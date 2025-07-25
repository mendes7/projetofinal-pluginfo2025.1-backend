import { IsEmailField } from 'src/common/decorators/email.decorator';
import { IsPassword } from 'src/common/decorators/password.decorator';

export class LoginDto {
  @IsEmailField()
  email: string;

  @IsPassword()
  password: string;
}
