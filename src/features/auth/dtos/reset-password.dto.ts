import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Matches, Length } from 'class-validator';
import { IsPassword } from '../../../common/decorators/password.decorator';

export class ResetPasswordDto {
  @IsPassword()
  newPassword: string;

  @ApiProperty({
    description: 'Password reset token (32-byte hex string)',
    example: 'aceeac8d7d51ba1c5622608a1fa0cccd21f568015b70e1511e8ad5b126960bc4',
    minLength: 64,
    maxLength: 64,
    pattern: '^[a-f0-9]{64}$',
    required: true,
  })
  @IsString()
  @Length(64, 64, {
    message: 'Token must be exactly 64 characters long',
  })
  @Matches(/^[a-f0-9]+$/, {
    message: 'Token must contain only hexadecimal characters (0-9, a-f)',
  })
  @IsNotEmpty()
  token: string;
}
