import { LoginDto } from '../dtos/auth-login.dto';
import { LoginResponseDto } from '../dtos/auth-response.dto';

export abstract class IAuthService {
  abstract login(data: LoginDto): Promise<LoginResponseDto>;
}
