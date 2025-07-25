import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsInt, Min, IsUUID } from 'class-validator';
import { Prisma } from '@prisma/client';
import { IsEmailField } from '../../../common/decorators/email.decorator';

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

  @IsEmailField()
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
