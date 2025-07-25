import { IsNotEmpty, IsString, IsDate, IsNumber, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateEventDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the event',
    example: 'Event Name',
  })
  name: string;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  @ApiProperty({
    description: 'The date of the event (YYYY-MM-DD)',
    example: '2026-04-14',
  })
  date: Date;

  @IsNotEmpty()
  @IsUrl()
  @ApiProperty({
    description: 'The image of the event (URL)',
    example: 'https://example.com/image.jpg',
  })
  image: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The description of the event',
    example: 'This is a description of the event',
  })
  description: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The CEP of the event',
    example: '40390740',
  })
  cep: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: 'The number of the address',
    example: 14,
  })
  addressNumber: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The category of the event',
    example: 'Stand-up Comedy',
  })
  category: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The attraction of the event',
    example: 'Michael Jackson show',
  })
  attraction: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The ticket type of the event',
    example: 'Meia Entrada',
  })
  ticketType: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: 'The ticket number of the event',
    example: 100,
  })
  ticketNumber: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: 'The ticket price of the event',
    example: 100,
  })
  ticketPrice: number;
}
