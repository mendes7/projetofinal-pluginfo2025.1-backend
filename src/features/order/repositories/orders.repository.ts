import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { IOrderRepository } from '../interfaces/order-repository.interface';
import { Event, Prisma } from '@prisma/client';
import {
  EventAvailabilityDto,
  ORDER_WITH_TICKETS_AND_EVENTS_SELECT,
  OrderResponseDto,
} from '../dto/order-response.dto';
import { CreateOrderDto } from '../dto/create-order.dto';

@Injectable()
export class PrismaOrderRepository implements IOrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByIdWithDetails(orderId: string): Promise<OrderResponseDto | null> {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      select: ORDER_WITH_TICKETS_AND_EVENTS_SELECT,
    });

    return order ? new OrderResponseDto(order) : null;
  }

  async findEventsAvailability(
    items: Array<{ eventId: string; quantity: number }>,
  ): Promise<EventAvailabilityDto[]> {
    const eventIds = items.map((item) => item.eventId);

    const events = await this.prisma.event.findMany({
      where: { id: { in: eventIds } },
      select: { id: true, ticketSold: true, ticketNumber: true },
    });

    return items.map((item) => {
      const event = events.find((e) => e.id === item.eventId);

      if (!event) {
        return {
          id: item.eventId,
          isAvailable: false,
          requestedQuantity: item.quantity,
          availableTickets: 0,
          totalTickets: 0,
        };
      }

      return {
        id: item.eventId,
        isAvailable: event.ticketSold + item.quantity <= event.ticketNumber,
        requestedQuantity: item.quantity,
        availableTickets: event.ticketNumber - event.ticketSold,
        totalTickets: event.ticketNumber,
      };
    });
  }

  async createOrderWithTickets(orderData: CreateOrderDto): Promise<string> {
    return this.prisma.$transaction(async (tx) => {
      const { items, ...orderInfo } = orderData;

      const order = await tx.order.create({
        data: orderInfo,
      });

      await this.createTicketsForOrder(tx, order.id, items);

      return order.id;
    });
  }

  private async createTicketsForOrder(
    tx: Prisma.TransactionClient,
    orderId: string,
    items: Array<{ eventId: string; quantity: number }>,
  ): Promise<void> {
    for (const item of items) {
      await tx.event.update({
        where: { id: item.eventId },
        data: { ticketSold: { increment: item.quantity } },
      });
    }

    const allTickets = items.flatMap((item) =>
      Array.from({ length: item.quantity }, () => ({
        orderId,
        eventId: item.eventId,
      })),
    );

    if (allTickets.length > 0) {
      await tx.ticket.createMany({
        data: allTickets,
      });
    }
  }
}
