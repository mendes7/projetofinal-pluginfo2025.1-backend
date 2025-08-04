import {
  IsNotEmpty,
  IsString,
  IsDate,
  IsNumber,
  IsUrl,
  IsArray,
  ValidateNested,
  ArrayMinSize,
  IsOptional,
  Validate,
  IsDecimal,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CreateAttractionDto } from './create-attraction.dto';
import { Decimal } from '@prisma/client/runtime/library';
import { TransformDecimal } from 'src/common/decorators/decimal.decorator';

export class CreateTicketTypeDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'Name of the ticket type',
    example: 'Inteira',
  })
  name: string;

  @IsNotEmpty()
  @Validate(IsDecimal)
  @TransformDecimal()
  @ApiProperty({
    description: 'Price of the ticket type',
    example: 50.0,
    type: 'number',
    format: 'decimal',
  })
  price: Decimal;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: 'Total quantity available',
    example: 100,
  })
  quantity: number;
}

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
    example: '2025-10-28T20:00:00.000Z',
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

  @IsOptional()
  @IsString()
  @ApiProperty({
    required: false,
    description: 'The complement of the address',
    example: 'Second floor',
  })
  complement?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The category of the event',
    example: 'Stand-up Comedy',
  })
  category: string;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @Type(() => CreateAttractionDto)
  @ApiProperty({
    description: 'The attractions of the event',
    type: [CreateAttractionDto],
    example: [{ name: 'Michael Jackson' }, { name: 'Sabrina Carpenter' }],
  })
  attractions: CreateAttractionDto[];

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @Type(() => CreateTicketTypeDto)
  @ApiProperty({
    description: 'Ticket types for the event',
    type: [CreateTicketTypeDto],
    example: [
      { name: 'Inteira', price: 50.0, quantity: 100 },
      { name: 'Meia', price: 25.0, quantity: 50 },
    ],
  })
  ticketTypes: CreateTicketTypeDto[];
}
