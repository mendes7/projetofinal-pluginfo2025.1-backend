import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsEmail,
  IsInt,
  Min,
  IsString,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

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
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'User age (must be a positive integer)',
    example: 25,
    minimum: 0,
    required: true,
  })
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  age: number;

  @ApiProperty({
    description: 'User password (min 8 chars, at least 1 letter and 1 number)',
    example: 'Password123',
    minLength: 8,
    maxLength: 32,
    required: true,
  })
  @IsString()
  @MinLength(8)
  @MaxLength(32)
  @Matches(/(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
    message: 'Password must contain at least 1 letter and 1 number',
  })
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    description: 'Url of image',
    example: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
    required: true,
  })
  @IsString()
  image: string;
}
