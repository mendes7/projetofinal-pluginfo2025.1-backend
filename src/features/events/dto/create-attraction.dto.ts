import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttractionDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the attraction',
    example: 'Michael Jackson show',
  })
  name: string;
}
