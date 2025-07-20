import { AuthLoginDto, AuthUserDto } from '../dtos/auth-response.dto';

export abstract class IAuthRepository {
  abstract findByEmail(email: string): Promise<AuthLoginDto | null>;
  abstract findById(id: string): Promise<AuthUserDto | null>;
}
