import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
import { hash } from 'bcrypt';
import { randomBytes } from 'crypto';
import { LoginDto } from './dtos/auth-login.dto';
import { IAuthService } from './interfaces/auth-service.interface';
import { IAuthRepository } from './interfaces/auth-repository.interface';
import { AuthUserDto } from './dtos/auth-response.dto';
import { MailService } from 'src/modules/mail/mail.service';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    private authRepository: IAuthRepository,
    private jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  async validateUser(email: string, password: string): Promise<AuthUserDto> {
    const user = await this.authRepository.findByEmail(email);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isMatch = await compare(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  async login(data: LoginDto) {
    const user = await this.validateUser(data.email, data.password);

    const payload = {
      email: user.email,
      id: user.id,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async requestPasswordReset(email: string): Promise<void> {
    const user = await this.authRepository.findByEmail(email);
    if (!user) {
      return;
    }

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await this.authRepository.deleteResetTokensByEmail(email);
    await this.authRepository.createResetToken({ email, token, expiresAt });
    await this.mailService.sendPasswordResetEmail(email, token);
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const resetToken = await this.authRepository.findPasswordResetToken(token);

    if (!resetToken || new Date() > resetToken.expiresAt) {
      await this.authRepository.invalidateToken(token);
      throw new UnauthorizedException('Invalid or expired token');
    }

    const hashedPassword = await hash(newPassword, 10);
    await this.authRepository.updatePassword(resetToken.email, hashedPassword);
    await this.authRepository.invalidateToken(token);
  }

  async sendInitialPassword(email: string): Promise<void> {
    const user = await this.authRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const tempPassword = randomBytes(4).toString('hex');
    const hashedPassword = await hash(tempPassword, 10);

    await this.authRepository.updatePassword(email, hashedPassword);

    await this.mailService.sendInitialPassword(email, tempPassword);
  }
}
