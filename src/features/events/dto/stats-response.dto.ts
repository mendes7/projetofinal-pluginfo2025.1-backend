import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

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
