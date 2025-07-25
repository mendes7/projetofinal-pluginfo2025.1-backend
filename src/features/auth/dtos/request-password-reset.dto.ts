import { IsEmailField } from '../../../common/decorators/email.decorator';

export class RequestPasswordResetDto {
  @IsEmailField()
  email: string;
}
