import { CreateOrderDto } from '../dto/create-order.dto';
import { OrderAvailabilityResponseDto } from '../dto/order-response.dto';

export abstract class IOrderService {
  abstract create(data: CreateOrderDto): Promise<OrderAvailabilityResponseDto>;
}
