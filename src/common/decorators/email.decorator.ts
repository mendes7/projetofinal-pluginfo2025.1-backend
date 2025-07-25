import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export function IsEmailField() {
  return applyDecorators(
    ApiProperty({
      description: 'User email address',
      example: 'user@example.com',
      format: 'email',
      required: true,
    }),
    IsEmail(),
    IsNotEmpty(),
  );
}
