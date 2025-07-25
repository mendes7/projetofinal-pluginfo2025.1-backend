import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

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
    example: '2026-04-14',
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
    description: 'The category of the event',
    example: 'Stand-up Comedy',
  })
  category: string;

  @ApiProperty({
    description: 'The attraction of the event',
    example: 'Michael Jackson show',
  })
  attraction: string;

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
    example: 100,
  })
  ticketPrice: number;

  @ApiProperty({
    description: 'The user id of the user that created the event',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  userId: string;
}

export const SAFE_EVENT_SELECT = {
  id: true,
  name: true,
  date: true,
  image: true,
  description: true,
  cep: true,
  addressNumber: true,
  category: true,
  attraction: true,
  ticketType: true,
  ticketNumber: true,
  ticketPrice: true,
  userId: true,
};
