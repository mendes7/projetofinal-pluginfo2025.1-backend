import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsString,
  IsUUID,
  IsOptional,
  IsBoolean,
  IsDateString,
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
    description: 'Event date',
    example: '2025-10-28T20:00:00.000Z or 2025-10-28',
  })
  @Type(() => Date)
  @IsDateString()
  @IsOptional()
  date?: Date;

  @ApiPropertyOptional({
    description: 'Event category',
    example: 'Standup Comedy',
  })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({
    description: 'Event ticket type',
    example: 'Meia Entrada',
  })
  @IsString()
  @IsOptional()
  ticketType?: string;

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
  })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
