import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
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

export class UpdateEventDto extends PartialType(CreateEventDto) {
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

  @ApiPropertyOptional({
    description: 'Type of ticket',
    example: 'Meia Entrada',
  })
  @IsString()
  @IsOptional()
  ticketType?: string;

  @ApiPropertyOptional({
    description: 'Number of tickets available',
    example: 100,
  })
  @IsNumber()
  @IsOptional()
  ticketNumber?: number;

  @ApiPropertyOptional({
    description: 'The ticket price of the event (with 2 decimal places)',
    example: 30.99,
    type: 'number',
    format: 'decimal',
    minimum: 0.0,
  })
  @Validate(IsDecimal)
  @TransformDecimal()
  @IsOptional()
  ticketPrice?: Decimal;
}
