import { LoginDto } from '../dtos/auth-login.dto';
import { LoginResponseDto } from '../dtos/auth-response.dto';

export abstract class IAuthService {
  abstract login(data: LoginDto): Promise<LoginResponseDto>;
  abstract requestPasswordReset(email: string): Promise<void>;
  abstract resetPassword(token: string, newPassword: string): Promise<void>;
  abstract sendInitialPassword(email: string): Promise<void>;
}
