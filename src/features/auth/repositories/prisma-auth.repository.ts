import { PrismaService } from 'src/database/prisma.service';
import { Injectable } from '@nestjs/common';
import { IAuthRepository } from '../interfaces/auth-repository.interface';
import { AuthLoginDto, AuthUserDto } from '../dtos/auth-response.dto';
import { AUTH_LOGIN_SELECT, AUTH_USER_SELECT } from '../dtos/auth-response.dto';

@Injectable()
export class PrismaAuthRepository implements IAuthRepository {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string): Promise<AuthLoginDto | null> {
    return this.prisma.user.findUnique({
      where: { email },
      select: AUTH_LOGIN_SELECT,
    });
  }

  async findById(sub: string): Promise<AuthUserDto | null> {
    return this.prisma.user.findUnique({
      where: { id: sub },
      select: AUTH_USER_SELECT,
    });
  }

  async createResetToken(data: {
    email: string;
    token: string;
    expiresAt: Date;
  }) {
    await this.prisma.passwordResetToken.create({ data });
  }

  async deleteResetTokensByEmail(email: string) {
    await this.prisma.passwordResetToken.deleteMany({ where: { email } });
  }

  async findPasswordResetToken(token: string) {
    return this.prisma.passwordResetToken.findUnique({
      where: { token },
      select: { email: true, expiresAt: true },
    });
  }

  async updatePassword(email: string, newPassword: string) {
    await this.prisma.user.update({
      where: { email },
      data: { password: newPassword },
    });
  }

  async invalidateToken(token: string): Promise<void> {
    await this.prisma.passwordResetToken.delete({
      where: { token },
    });
  }
}
