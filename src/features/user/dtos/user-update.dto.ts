import {
  IsString,
  IsOptional,
  MinLength,
  MaxLength,
  Matches,
  IsInt,
  Min,
  IsNotEmpty,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({
    description: 'New user name',
    example: 'New User Example',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    description: 'New password (min 8 chars, at least 1 letter and 1 number)',
    example: 'NewPassword123',
    minLength: 8,
    maxLength: 32,
  })
  @IsOptional()
  @IsString()
  @MinLength(8)
  @MaxLength(32)
  @Matches(/(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
    message: 'Password must contain at least 1 letter and 1 number',
  })
  password?: string;

  @ApiPropertyOptional({
    description: 'User age (must be a positive integer)',
    example: 25,
    minimum: 0,
    required: true,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @IsNotEmpty()
  age?: number;

  @ApiPropertyOptional({
    description: 'Url of image',
    example: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
  })
  @IsOptional()
  @IsString()
  image?: string;
}
