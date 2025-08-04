import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsUUID,
  IsDateString,
  IsEmail,
  IsString,
} from 'class-validator';
import { Prisma } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class EventOrderResponseDto {
  @ApiProperty({
    description: 'Event ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'Event name',
    example: 'Rock in Rio 2023',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Event date' })
  date: Date;

  constructor(partial: Partial<EventOrderResponseDto>) {
    Object.assign(this, partial);
  }
}

export class TicketTypeOrderResponseDto {
  @ApiProperty({
    description: 'Ticket type ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'Ticket type name',
    example: 'VIP',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Ticket price',
    example: 100.5,
  })
  price: Decimal;

  @ApiProperty({
    description: 'Associated event',
    type: EventOrderResponseDto,
  })
  event: EventOrderResponseDto;

  constructor(partial: Partial<TicketTypeOrderResponseDto>) {
    Object.assign(this, partial);
  }
}

export class TicketOrderResponseDto {
  @ApiProperty({
    description: 'Ticket ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'Ticket unique code',
    example: 'TICKET-ABC123',
  })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ description: 'Ticket type ID' })
  @IsUUID()
  ticketTypeId: string;

  @ApiProperty({
    description: 'Associated ticket type',
    type: () => TicketTypeOrderResponseDto,
  })
  ticketType: TicketTypeOrderResponseDto;

  constructor(partial: Partial<TicketOrderResponseDto>) {
    Object.assign(this, partial);
  }
}

export class OrderResponseDto {
  @ApiProperty({
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'Order creation date',
    example: '2023-01-01T00:00:00.000Z',
  })
  @IsDateString()
  createdAt: Date;

  @ApiProperty({
    description: 'Buyer full name',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  buyerName: string;

  @ApiProperty({
    description: 'Buyer email',
    example: 'john.doe@example.com',
  })
  @IsEmail()
  buyerEmail: string;

  @ApiProperty({
    description: 'Total order amount',
    example: 250.5,
    type: 'number',
  })
  total: Decimal;

  @ApiProperty({
    description: 'Buyer CPF',
    example: '12345678901',
  })
  @IsString()
  @IsNotEmpty()
  buyerCPF: string;

  @ApiProperty({
    description: 'List of tickets in this order',
    type: [TicketOrderResponseDto],
  })
  tickets: TicketOrderResponseDto[];

  constructor(partial: Partial<OrderResponseDto>) {
    Object.assign(this, partial);
  }
}

export const ORDER_WITH_TICKETS_AND_EVENTS_SELECT = {
  id: true,
  createdAt: true,
  buyerName: true,
  buyerEmail: true,
  buyerCPF: true,
  total: true,
  tickets: {
    select: {
      id: true,
      code: true,
      ticketTypeId: true,
      ticketType: {
        select: {
          id: true,
          name: true,
          price: true,
          event: {
            select: {
              id: true,
              name: true,
              date: true,
            },
          },
        },
      },
    },
  },
} satisfies Prisma.OrderSelect;

export class EventAvailabilityDto {
  id: string;
  isAvailable: boolean;
  requestedQuantity: number;
  availableQuantity?: number;
  availableTickets: number;
  totalTickets: number;
  eventName?: string;
  ticketTypeName?: string;
}
