import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  MinLength,
  MaxLength,
  Matches,
  IsNotEmpty,
} from 'class-validator';

export function IsPassword() {
  return applyDecorators(
    ApiProperty({
      description:
        'User password (min 8 chars, at least 1 letter and 1 number)',
      example: 'Password123',
      minLength: 8,
      maxLength: 32,
      required: true,
    }),
    IsString(),
    MinLength(8),
    MaxLength(32),
    Matches(/(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
      message: 'Password must contain at least 1 letter and 1 number',
    }),
    IsNotEmpty(),
  );
}
