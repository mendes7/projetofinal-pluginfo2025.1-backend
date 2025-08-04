import { CreateOrderDto } from '../dto/create-order.dto';
import {
  EventAvailabilityDto,
  OrderResponseDto,
} from '../dto/order-response.dto';

export abstract class IOrderRepository {
  abstract findByIdWithDetails(
    orderId: string,
  ): Promise<OrderResponseDto | null>;
  abstract findTicketTypesAvailability(
    items: Array<{ ticketTypeId: string; quantity: number }>,
  ): Promise<EventAvailabilityDto[]>;
  abstract createOrderWithTickets(orderData: CreateOrderDto): Promise<string>;
}
