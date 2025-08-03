import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsString,
  IsUUID,
  IsOptional,
  Matches,
  IsArray,
  IsInt,
  Min,
} from 'class-validator';

export class SearchEventDto {
  @ApiPropertyOptional({
    description: 'Event ID (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsUUID(4, { message: 'Invalid UUID format' })
  @IsOptional()
  id?: string;

  @ApiPropertyOptional({
    description: 'Event name',
    example: 'Event Name',
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    description: 'Event date in YYYY-MM-DD format',
    example: '2025-10-28',
    format: 'date',
  })
  @IsOptional()
  @IsString({ message: 'Date it must be a string.' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'A data deve estar no formato YYYY-MM-DD.',
  })
  date?: string;

  @ApiPropertyOptional({
    description: 'Event category',
    example: 'Standup,teatro',
    type: [String],
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.split(',').map((item) => item.trim());
    }
  })
  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  category?: string[];

  @ApiPropertyOptional({
    description: 'Event ticket type',
    example: 'Meia Entrada',
  })
  @IsString()
  @IsOptional()
  ticketTypeName?: string;

  @ApiPropertyOptional({
    description: 'User ID of the user that created the event',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID(4, { message: 'Invalid UUID format' })
  @IsOptional()
  userId?: string;

  @ApiPropertyOptional({
    description: 'The active status of the event',
    example: true,
    enum: ['true', 'false'],
  })
  @IsString()
  @IsOptional()
  active?: string;

  @ApiPropertyOptional({
    description: 'The number of the pages you want to return',
    example: 1,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({
    description: 'The number of itens on the page',
    example: 10,
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;

  @ApiPropertyOptional({
    description: 'filters events that have already passed and are yet to come',
    example: 'upcoming / past',
    enum: ['upcoming', 'past'],
  })
  @IsOptional()
  @IsString({ message: 'Date it must be a string.' })
  timeframe?: string;
}
