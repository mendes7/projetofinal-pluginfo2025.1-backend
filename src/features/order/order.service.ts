import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderRepository } from './repositories/orders.repository';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly prisma: PrismaService,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const { buyerEmail, buyerName, buyerCPF, items } = createOrderDto;
    if (!items || items.length === 0) {
      throw new BadRequestException('Items are required');
    }

    const createdOrderId = await this.prisma.$transaction(async (tx) => {
      for (const item of items) {
        const event = await tx.event.findUnique({
          where: { id: item.eventId },
        });
        if (!event) {
          throw new BadRequestException('The event dont exists');
        }
        if (event.ticketSold + item.quantity > event.ticketNumber) {
          throw new BadRequestException('Event stock sold out');
        }
      }
      const order = await tx.order.create({
        data: { buyerEmail, buyerName, buyerCPF },
      });
      for (const item of items) {
        await tx.event.update({
          where: { id: item.eventId },
          data: { ticketSold: { increment: item.quantity } },
        });
        for (let i = 0; i < item.quantity; i++) {
          await tx.ticket.create({
            data: {
              orderId: order.id,
              eventId: item.eventId,
            },
          });
        }
      }
      return order.id;
    });
    return this.orderRepository.findByIdWithDetails(createdOrderId);
  }
}
