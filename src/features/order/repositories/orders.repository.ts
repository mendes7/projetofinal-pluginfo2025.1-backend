import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { IOrderRepository } from '../interfaces/order-repository.interface';
import { Prisma } from '@prisma/client';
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

  async findTicketTypesAvailability(
    items: Array<{ ticketTypeId: string; quantity: number }>,
  ): Promise<EventAvailabilityDto[]> {
    const ticketTypeIds = items.map((item) => item.ticketTypeId);

    const ticketTypes = await this.prisma.ticketType.findMany({
      where: { id: { in: ticketTypeIds } },
      select: {
        id: true,
        name: true,
        sold: true,
        quantity: true,
        event: { select: { name: true } },
      },
    });

    return items.map((item) => {
      const ticketType = ticketTypes.find((tt) => tt.id === item.ticketTypeId);

      if (!ticketType) {
        return {
          id: item.ticketTypeId,
          isAvailable: false,
          requestedQuantity: item.quantity,
          availableTickets: 0,
          totalTickets: -1,
          eventName: undefined,
          ticketTypeName: undefined,
        };
      }

      return {
        id: item.ticketTypeId,
        isAvailable: ticketType.sold + item.quantity <= ticketType.quantity,
        requestedQuantity: item.quantity,
        availableTickets: ticketType.quantity - ticketType.sold,
        totalTickets: ticketType.quantity,
        eventName: ticketType.event.name,
        ticketTypeName: ticketType.name,
      };
    });
  }

  async createOrderWithTickets(orderData: CreateOrderDto): Promise<string> {
    return this.prisma.$transaction(async (tx) => {
      const ticketTypes = await tx.ticketType.findMany({
        where: {
          id: { in: orderData.items.map((i) => i.ticketTypeId) },
        },
        select: { id: true, price: true },
      });

      const total = orderData.items.reduce((sum, item) => {
        const ticketType = ticketTypes.find(
          (tt) => tt.id === item.ticketTypeId,
        );
        const itemPrice = ticketType?.price.toNumber() ?? 0;
        return sum + itemPrice * item.quantity;
        //return sum + (ticketType?.price.toNumber() || 0) * item.quantity;
      }, 0);

      const order = await tx.order.create({
        data: {
          buyerName: orderData.buyerName,
          buyerEmail: orderData.buyerEmail,
          buyerCPF: orderData.buyerCPF,
          total,
        },
      });

      await this.createTicketsForOrder(
        tx,
        order.id,
        orderData.items,
        ticketTypes,
      );

      return order.id;
    });
  }

  private async createTicketsForOrder(
    tx: Prisma.TransactionClient,
    orderId: string,
    items: Array<{ ticketTypeId: string; quantity: number }>,
    ticketTypes: Array<{ id: string; price: Prisma.Decimal }>,
  ): Promise<void> {
    for (const item of items) {
      await tx.ticketType.update({
        where: { id: item.ticketTypeId },
        data: { sold: { increment: item.quantity } },
      });
    }

    const allTickets = items.flatMap((item) => {
      const ticketType = ticketTypes.find((tt) => tt.id === item.ticketTypeId);
      const pricePaid = ticketType?.price.toNumber() ?? 0;
      return Array.from({ length: item.quantity }, () => ({
        orderId,
        ticketTypeId: item.ticketTypeId,
        pricePaid,
      }));
    });
    if (allTickets.length > 0) {
      await tx.ticket.createMany({
        data: allTickets,
      });
    }
  }
}
