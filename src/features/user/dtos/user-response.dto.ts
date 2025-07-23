import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsEmail, IsInt, Min, IsUUID } from 'class-validator';
import { Prisma } from '@prisma/client';

export class UserResponseDto {
  @ApiProperty({
    description: 'User unique ID (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'User full name',
    example: 'User Example',
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'User valid email address',
    example: 'user.example@exemplo.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User age',
    example: 30,
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  age: number;

  @ApiProperty({
    description: 'User role',
    example: 'EVENT_OWNER',
    enum: ['EVENT_OWNER', 'ADMIN'],
  })
  @IsNotEmpty()
  role: string;

  @ApiProperty({
    description: 'Url of image',
    example: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
    required: true,
  })
  @IsNotEmpty()
  image: string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}

export const SAFE_USER_SELECT = {
  id: true,
  name: true,
  email: true,
  age: true,
  role: true,
  image: true,
} satisfies Prisma.UserSelect;
