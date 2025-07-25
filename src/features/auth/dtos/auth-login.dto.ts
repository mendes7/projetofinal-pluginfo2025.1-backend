import { IsEmailField } from '../../../common/decorators/email.decorator';
import { IsPassword } from '../../../common/decorators/password.decorator';

export class LoginDto {
  @IsEmailField()
  email: string;

  @IsPassword()
  password: string;
}
