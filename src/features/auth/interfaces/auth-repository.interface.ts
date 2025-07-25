import { AuthLoginDto, AuthUserDto } from '../dtos/auth-response.dto';

export abstract class IAuthRepository {
  abstract findByEmail(email: string): Promise<AuthLoginDto | null>;
  abstract findById(id: string): Promise<AuthUserDto | null>;
  abstract createResetToken(data: {
    email: string;
    token: string;
    expiresAt: Date;
  }): Promise<void>;
  abstract deleteResetTokensByEmail(email: string): Promise<void>;
  abstract findPasswordResetToken(
    token: string,
  ): Promise<{ email: string; expiresAt: Date } | null>;
  abstract updatePassword(email: string, newPassword: string): Promise<void>;
  abstract invalidateToken(token: string): Promise<void>;
}
