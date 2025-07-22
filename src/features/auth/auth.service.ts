import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
import { LoginDto } from './dtos/auth-login.dto';
import { IAuthService } from './interfaces/auth-service.interface';
import { IAuthRepository } from './interfaces/auth-repository.interface';
import { AuthUserDto } from './dtos/auth-response.dto';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    private authRepository: IAuthRepository,
    private jwtService: JwtService,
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
}
