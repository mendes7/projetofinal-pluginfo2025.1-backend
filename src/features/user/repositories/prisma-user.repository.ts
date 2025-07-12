import { PrismaService } from 'src/database/prisma.service';
import { UserIRepository } from '../interfaces/user-repository.interface';
import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';

@Injectable()
export class PrismaUserRepository implements UserIRepository {
  constructor(private prisma: PrismaService) {}

  async create(
    name: string,
    email: string,
    password: string,
    age: number,
  ): Promise<void> {
    await this.prisma.user.create({
      data: {
        name,
        email,
        password,
        age,
      },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
