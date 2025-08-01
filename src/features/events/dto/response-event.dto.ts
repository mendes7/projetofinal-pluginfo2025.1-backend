import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CreateAttractionDto } from './create-attraction.dto';
import { Attraction } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class EventOwnerDto {
  name: string;
  email: string;
  image: string;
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
    example: 'https://example.  com/image.jpg',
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
    description: 'The ticket type of the event',
    example: 'Meia Entrada',
  })
  ticketType: string;

  @ApiProperty({
    description: 'The ticket number of the event',
    example: 100,
  })
  ticketNumber: number;

  @ApiProperty({
    description: 'The ticket price of the event',
    example: 30.99,
  })
  ticketPrice: Decimal;

  @ApiProperty({
    description: 'Number of tickets sold',
    example: 50,
  })
  ticketSold: number;

  @ApiProperty({
    description: 'The user id of the user that created the event',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  userId: string;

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
  attractions: true,
  ticketType: true,
  ticketNumber: true,
  ticketPrice: true,
  ticketSold: true,
  userId: true,
  User: {
    select: {
      name: true,
      image: true,
      email: true,
    },
  },
};
