import {
  IsEmail,
  IsNotEmpty,
  IsUUID,
  IsArray,
  ValidateNested,
  IsString,
  ArrayMinSize,
  IsInt,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class OrderItemDto {
  @IsNotEmpty()
  @IsUUID()
  @ApiProperty({
    description: 'The ID of the ticket type',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  ticketTypeId: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @ApiProperty({
    description: 'The quantity of the tickets',
    example: 1,
  })
  quantity: number;
}

export class CreateOrderDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The email of the buyer',
    example: 'john.doe@example.com',
  })
  buyerEmail: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the buyer',
    example: 'John Doe',
  })
  buyerName: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The CPF of the buyer',
    example: '12345678900',
  })
  buyerCPF: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  @ArrayMinSize(1)
  @ApiProperty({
    description: 'The items of the order',
    type: [OrderItemDto],
  })
  items: OrderItemDto[];
}
