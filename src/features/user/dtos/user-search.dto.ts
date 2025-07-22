import { IsEmail, IsOptional, IsUUID } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UserSearchDto {
  @ApiPropertyOptional({
    description: 'User ID (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsUUID(4, { message: 'Invalid UUID format' })
  @IsOptional()
  id?: string;

  @ApiPropertyOptional({
    description: 'User email (exact match required)',
    example: 'user@example.com',
    format: 'email',
  })
  @IsOptional()
  @IsEmail()
  email?: string;
}
