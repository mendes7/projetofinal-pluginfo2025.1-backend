import { ApiProperty } from '@nestjs/swagger';
import { IsEmailField } from '../../../common/decorators/email.decorator';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmailField()
  email: string;

  @ApiProperty({
    description: 'User password',
    example: 'Password123',
    minLength: 8,
    maxLength: 32,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}
