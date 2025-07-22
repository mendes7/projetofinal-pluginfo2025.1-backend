import { ApiProperty } from '@nestjs/swagger';
import { Prisma } from '@prisma/client';
import { IsJWT } from 'class-validator';

export class LoginResponseDto {
  @ApiProperty({
    description: 'JWT Token for authentication',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  @IsJWT()
  access_token: string;
}

export class AuthUserDto {
  @ApiProperty({
    description: 'User unique ID (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
    format: 'email',
  })
  email: string;

  @ApiProperty({
    description: 'User role',
    example: 'EVENT_OWNER',
    enum: ['EVENT_OWNER', 'ADMIN'],
  })
  role: string;
}

export class AuthLoginDto {
  id: string;
  email: string;
  password: string;
  role: string;
}

export const AUTH_LOGIN_SELECT = {
  id: true,
  email: true,
  password: true,
  role: true,
} satisfies Prisma.UserSelect;

export const AUTH_USER_SELECT = {
  id: true,
  email: true,
  role: true,
} satisfies Prisma.UserSelect;
