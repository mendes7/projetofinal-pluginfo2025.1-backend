import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { IOrderService } from './interfaces/order-service.interface';
import { OrderResponseDto } from './dto/order-response.dto';
import { IOrderRepository } from './interfaces/order-repository.interface';
import { MailService } from 'src/modules/mail/mail.service';

@Injectable()
export class OrderService implements IOrderService {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly mailService: MailService,
  ) {}

  async create(data: CreateOrderDto): Promise<OrderResponseDto> {
    if (!data.items?.length) {
      throw new BadRequestException('Items are required');
    }

    const ticketTypesAvailability =
      await this.orderRepository.findTicketTypesAvailability(data.items);

    ticketTypesAvailability.forEach((ticketType) => {
      if (ticketType.totalTickets === -1) {
        throw new BadRequestException(
          `Ticket type ${ticketType.id} doesn't exist`,
        );
      }
      if (!ticketType.isAvailable) {
        throw new BadRequestException(
          `Ingressos esgotados para ${ticketType.ticketTypeName} no evento ${ticketType.eventName}. ` +
            `Solicitados: ${ticketType.requestedQuantity}, ` +
            `Disponíveis: ${ticketType.availableTickets}`,
        );
      }
    });

    const createdOrderId =
      await this.orderRepository.createOrderWithTickets(data);
    const order =
      await this.orderRepository.findByIdWithDetails(createdOrderId);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    await this.mailService.sendOrderConfirmation(order.buyerEmail, order);

    return order;
  }
}
