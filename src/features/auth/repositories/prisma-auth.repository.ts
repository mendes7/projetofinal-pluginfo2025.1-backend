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
}
