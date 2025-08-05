import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { IOrderService } from './interfaces/order-service.interface';
import { OrderResponseDto } from './dto/order-response.dto';

@ApiTags('Order')
@Controller('order')
export class OrderController {
  constructor(private readonly orderService: IOrderService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new order',
    description:
      'Creates a new order with the specified tickets. Validates ticket availability before creation.',
  })
  @ApiBody({
    type: CreateOrderDto,
    description: 'Order details including ticket types and quantities',
  })
  @ApiCreatedResponse({
    description: 'Order successfully created',
    type: OrderResponseDto,
  })
  @ApiBadRequestResponse({
    description:
      'Bad request - issues with ticket availability or invalid data',
    schema: {
      example: {
        statusCode: 400,
        message: 'There are issues with ticket availability',
        errors: [
          {
            ticketTypeId: '123e4567-e89b-12d3-a456-426614174000',
            ticketTypeName: 'VIP Pass',
            eventName: 'Super Concert',
            requestedQuantity: 2,
            availableTickets: 1,
            totalTickets: 100,
            errorType: 'SOLD_OUT',
          },
          {
            ticketTypeId: '123e4567-e89b-12d3-a456-426614174000',
            requestedQuantity: 2,
            availableTickets: 0,
            totalTickets: -1,
            errorType: 'NOT_FOUND',
          },
        ],
      },
    },
  })
  async create(@Body() createOrderDto: CreateOrderDto) {
    const result = await this.orderService.create(createOrderDto);

    if (result.hasErrors) {
      throw new BadRequestException({
        message: 'There are issues with ticket availability',
        errors: result.errors,
      });
    }

    return result.order;
  }
}
