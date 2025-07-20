import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsEmail, IsInt, Min } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'User full name',
    example: 'Example Name',
    required: true,
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'User valid email address',
    example: 'example.name@exemplo.com',
    required: true,
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User age (must be a positive integer)',
    example: 25,
    minimum: 0,
    required: true,
  })
  @IsInt()
  @Min(0)
  age: number;

  @ApiProperty({
    description: 'User password',
    example: 'Password123@',
    minLength: 8,
    required: true,
  })
  @IsNotEmpty()
  password: string;
}
