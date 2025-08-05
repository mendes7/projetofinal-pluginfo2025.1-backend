import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';
import { ResponseEventDto } from './response-event.dto';

export class StatsResponseDto {
  @ApiProperty({
    description: 'Total number of tickets sold',
    example: 1500,
  })
  @IsNumber()
  ticketsSold: number;

  @ApiProperty({
    description: 'Total number of registered advertisers',
    example: 42,
  })
  @IsNumber()
  advertisersRegistered: number;

  @ApiProperty({
    description: 'Total number of events created',
    example: 75,
  })
  @IsNumber()
  eventsCreated: number;

  @ApiProperty({
    description: 'Total earnings received from all events (in currency)',
    example: 12500.5,
    type: 'number',
    format: 'decimal',
  })
  @IsNumber()
  earningsReceived: number;
}

export class CreatorStatsResponseDto {
  @ApiProperty({
    description: 'Total number of events created by the creator',
    example: 15,
  })
  @IsNumber()
  eventsCreated: number;

  @ApiProperty({
    description: 'Next upcoming event details',
    type: ResponseEventDto,
    required: false,
  })
  @IsOptional()
  nextEvent: ResponseEventDto | null;

  @ApiProperty({
    description: 'Total number of tickets sold for all creator events',
    example: 350,
  })
  @IsNumber()
  ticketsSold: number;

  @ApiProperty({
    description:
      'Total earnings received from all creator events (in currency)',
    example: 8750.75,
    type: 'number',
    format: 'decimal',
  })
  @IsNumber()
  earningsReceived: number;
}
