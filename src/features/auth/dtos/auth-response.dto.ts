import { ApiProperty } from '@nestjs/swagger';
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
  id: string;
  email: string;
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
};

export const AUTH_USER_SELECT = {
  id: true,
  email: true,
  role: true,
};
