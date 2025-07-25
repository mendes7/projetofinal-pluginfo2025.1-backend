import { IsEmailField } from 'src/common/decorators/email.decorator';

export class RequestPasswordResetDto {
  @IsEmailField()
  email: string;
}
