import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsUUID,
  IsDateString,
  IsEmail,
  IsString,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsIn,
  IsArray,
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
    type: 'number',
    format: 'decimal',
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
  @ApiProperty({
    description: 'Ticket type ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  id: string;

  @ApiProperty({
    description: 'Indicates if the requested quantity is available',
    example: true,
  })
  @IsBoolean()
  isAvailable: boolean;

  @ApiProperty({
    description: 'Quantity of tickets requested',
    example: 2,
  })
  @IsNumber()
  requestedQuantity: number;

  @ApiProperty({
    description: 'Available quantity (alias for availableTickets)',
    example: 10,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  availableQuantity?: number;

  @ApiProperty({
    description: 'Number of available tickets',
    example: 10,
  })
  @IsNumber()
  availableTickets: number;

  @ApiProperty({
    description:
      'Total number of tickets for this type (-1 if ticket type does not exist)',
    example: 100,
  })
  @IsNumber()
  totalTickets: number;

  @ApiProperty({
    description: 'Event name',
    example: 'Super Music Festival',
    required: false,
  })
  @IsString()
  @IsOptional()
  eventName?: string;

  @ApiProperty({
    description: 'Ticket type name',
    example: 'VIP Pass',
    required: false,
  })
  @IsString()
  @IsOptional()
  ticketTypeName?: string;
}

export class TicketAvailabilityErrorDto {
  @ApiProperty({
    description: 'ID of the ticket type with availability issue',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  ticketTypeId: string;

  @ApiProperty({
    description: 'Name of the ticket type',
    example: 'General Admission',
    required: false,
  })
  @IsString()
  @IsOptional()
  ticketTypeName?: string;

  @ApiProperty({
    description: 'Name of the event',
    example: 'Annual Tech Conference',
    required: false,
  })
  @IsString()
  @IsOptional()
  eventName?: string;

  @ApiProperty({
    description: 'Quantity of tickets requested',
    example: 3,
  })
  @IsNumber()
  requestedQuantity: number;

  @ApiProperty({
    description: 'Number of available tickets',
    example: 1,
  })
  @IsNumber()
  availableTickets: number;

  @ApiProperty({
    description:
      'Total number of tickets for this type (-1 if ticket type does not exist)',
    example: 100,
  })
  @IsNumber()
  totalTickets: number;

  @ApiProperty({
    description: 'Type of availability error',
    enum: ['NOT_FOUND', 'SOLD_OUT'],
    example: 'SOLD_OUT',
  })
  @IsIn(['NOT_FOUND', 'SOLD_OUT'])
  errorType: 'NOT_FOUND' | 'SOLD_OUT';
}

export class OrderAvailabilityResponseDto {
  @ApiProperty({
    description: 'Indicates if there were any availability errors',
    example: false,
  })
  @IsBoolean()
  hasErrors: boolean;

  @ApiProperty({
    description: 'List of availability errors, if any',
    type: [TicketAvailabilityErrorDto],
  })
  @IsArray()
  errors: TicketAvailabilityErrorDto[];

  @ApiProperty({
    description: 'Order details (only present if no errors)',
    type: OrderResponseDto,
    required: false,
  })
  @IsOptional()
  order?: OrderResponseDto;
}
