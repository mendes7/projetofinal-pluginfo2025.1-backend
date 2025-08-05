import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { IOrderService } from './interfaces/order-service.interface';
import {
  OrderAvailabilityResponseDto,
  TicketAvailabilityErrorDto,
} from './dto/order-response.dto';
import { IOrderRepository } from './interfaces/order-repository.interface';
import { MailService } from 'src/modules/mail/mail.service';

@Injectable()
export class OrderService implements IOrderService {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly mailService: MailService,
  ) {}

  async create(data: CreateOrderDto): Promise<OrderAvailabilityResponseDto> {
    if (!data.items?.length) {
      throw new BadRequestException('Items are required');
    }

    const ticketTypesAvailability =
      await this.orderRepository.findTicketTypesAvailability(data.items);

    const errors: TicketAvailabilityErrorDto[] = [];

    ticketTypesAvailability.forEach((ticketType) => {
      if (ticketType.totalTickets === -1) {
        errors.push({
          ticketTypeId: ticketType.id,
          requestedQuantity: ticketType.requestedQuantity,
          availableTickets: 0,
          totalTickets: -1,
          errorType: 'NOT_FOUND',
        });
      } else if (!ticketType.isAvailable) {
        errors.push({
          ticketTypeId: ticketType.id,
          ticketTypeName: ticketType.ticketTypeName,
          eventName: ticketType.eventName,
          requestedQuantity: ticketType.requestedQuantity,
          availableTickets: ticketType.availableTickets,
          totalTickets: ticketType.totalTickets,
          errorType: 'SOLD_OUT',
        });
      }
    });

    if (errors.length > 0) {
      return {
        hasErrors: true,
        errors,
        order: undefined,
      };
    }

    const createdOrderId =
      await this.orderRepository.createOrderWithTickets(data);
    const order =
      await this.orderRepository.findByIdWithDetails(createdOrderId);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    await this.mailService.sendOrderConfirmation(order.buyerEmail, order);

    return {
      hasErrors: false,
      errors: [],
      order,
    };
  }
}
