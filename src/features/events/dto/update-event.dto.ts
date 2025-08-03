import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { OmitType } from '@nestjs/mapped-types';
import { CreateEventDto } from './create-event.dto';
import {
  IsArray,
  ArrayMinSize,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
  IsBoolean,
  Validate,
  IsDecimal,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateAttractionDto } from './create-attraction.dto';
import { Decimal } from '@prisma/client/runtime/library';
import { TransformDecimal } from 'src/common/decorators/decimal.decorator';

export class UpdateTicketTypeDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description:
      'ID of an existing ticket type (when provided, updates the existing type instead of creating a new one)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  id?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'Name of the ticket type',
    example: 'Inteira',
  })
  name?: string;

  @IsOptional()
  @Validate(IsDecimal)
  @TransformDecimal()
  @ApiPropertyOptional({
    description: 'Price of the ticket type',
    example: 50.0,
    type: 'number',
  })
  price?: Decimal;

  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({
    description: 'Total quantity available',
    example: 100,
  })
  quantity?: number;
}

export class UpdateEventDto extends PartialType(
  OmitType(CreateEventDto, ['ticketTypes', 'attractions'] as const),
) {
  @ApiPropertyOptional({
    description: 'Name of the event',
    example: 'Event Name',
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    description: 'Date of the event',
    example: '2025-10-28T20:00:00.000Z',
  })
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  date?: Date;

  @ApiPropertyOptional({
    description: 'Image of the event',
    example: 'https://example.com/image.jpg',
  })
  @IsUrl()
  @IsOptional()
  image?: string;

  @ApiPropertyOptional({
    description: 'Description of the event',
    example: 'This is a description of the event',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    description: 'CEP of the event',
    example: '40390740',
  })
  @IsString()
  @IsOptional()
  cep?: string;

  @ApiPropertyOptional({
    description: 'Address number',
    example: 100,
  })
  @IsNumber()
  @IsOptional()
  addressNumber?: number;

  @ApiPropertyOptional({
    required: false,
    description: 'Category of the event',
    example: 'Standup Comedy',
  })
  @IsString()
  @IsOptional()
  category?: string;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({
    required: false,
    description: 'The active status of the event',
    example: true,
  })
  active?: boolean;

  @ApiPropertyOptional({
    description: 'Attraction of the event',
    type: [CreateAttractionDto],
    example: [{ name: 'Michael Jackson' }, { name: 'Sabrina Carpenter' }],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @Type(() => CreateAttractionDto)
  @IsOptional()
  attractions?: CreateAttractionDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateTicketTypeDto)
  @ApiPropertyOptional({
    description: 'Ticket types for the event',
    type: [UpdateTicketTypeDto],
    example: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Inteira Atualizada',
        price: 50.0,
        quantity: 100,
      },
      { name: 'Meia', price: 25.0, quantity: 50 },
    ],
  })
  ticketTypes?: UpdateTicketTypeDto[];
}
