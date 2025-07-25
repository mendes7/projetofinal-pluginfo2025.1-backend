import { IsEmailField } from '../../../common/decorators/email.decorator';

export class SendInitialPasswordDto {
  @IsEmailField()
  email: string;
}
