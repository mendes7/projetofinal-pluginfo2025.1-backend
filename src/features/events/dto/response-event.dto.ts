import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CreateAttractionDto } from './create-attraction.dto';
import { Attraction } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import { IsEmailField } from 'src/common/decorators/email.decorator';

export class EventOwnerDto {
  @ApiProperty({
    description: 'User name',
    example: 'Creator Name',
  })
  name: string;

  @IsEmailField()
  email: string;

  @ApiProperty({
    description: 'User image URL',
    example: 'image.jpg',
  })
  image: string;
}

export class ResponseTicketTypeDto {
  @ApiProperty({
    description: 'The id of the ticket type',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'The name of the ticket type',
    example: 'Inteira',
  })
  name: string;

  @ApiProperty({
    description: 'The price of the ticket type',
    example: 50.0,
    type: 'number',
  })
  price: Decimal;

  @ApiProperty({
    description: 'Total quantity available',
    example: 100,
  })
  quantity: number;

  @ApiProperty({
    description: 'Number of tickets sold',
    example: 0,
  })
  sold: number;

  @ApiProperty({
    description: 'Creation date of the ticket type',
    example: '2025-10-28T20:00:00.000Z',
  })
  createdAt: Date;
}

export class ResponseEventDto {
  @ApiProperty({
    description: 'The id of the event',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'The name of the event',
    example: 'Event Name',
  })
  name: string;

  @Type(() => Date)
  @ApiProperty({
    description: 'The date of the event (YYYY-MM-DD)',
    example: '2025-10-28T20:00:00.000Z',
  })
  date: Date;

  @ApiProperty({
    description: 'The image of the event (URL)',
    example: 'https://example.com/image.jpg',
  })
  image: string;

  @ApiProperty({
    description: 'The description of the event',
    example: 'This is a description of the event',
  })
  description: string;

  @ApiProperty({
    description: 'The cep of the event',
    example: '40390740',
  })
  cep: string;

  @ApiProperty({
    description: 'The address number of the event',
    example: 100,
  })
  addressNumber: number;

  @ApiProperty({
    description: 'The complement of the address',
    example: 'Second floor',
    required: false,
  })
  complement?: string | null;

  @ApiProperty({
    description: 'The active status of the event',
    example: true,
  })
  active: boolean;

  @ApiProperty({
    description: 'The category of the event',
    example: 'Stand-up Comedy',
  })
  category: string;

  @ApiProperty({
    description: 'The attractions of the event',
    type: [CreateAttractionDto],
    example: [{ name: 'Michael Jackson' }, { name: 'Sabrina Carpenter' }],
  })
  attractions: Attraction[];

  @ApiProperty({
    description: 'The ticket types available for this event',
    type: [ResponseTicketTypeDto],
  })
  ticketTypes: ResponseTicketTypeDto[];

  @ApiProperty({
    description: 'The id of the user that created the event',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  userId: string;

  @ApiProperty({
    type: EventOwnerDto,
  })
  User: EventOwnerDto;
}

export const SAFE_EVENT_SELECT = {
  id: true,
  name: true,
  date: true,
  image: true,
  description: true,
  cep: true,
  addressNumber: true,
  complement: true,
  active: true,
  category: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  attractions: true,
  User: {
    select: {
      name: true,
      image: true,
      email: true,
    },
  },
  ticketTypes: {
    select: {
      id: true,
      name: true,
      price: true,
      quantity: true,
      sold: true,
      createdAt: true,
    },
  },
};
