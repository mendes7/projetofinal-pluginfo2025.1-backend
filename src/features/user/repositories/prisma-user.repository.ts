import { PrismaService } from 'src/database/prisma.service';
import { IUserRepository } from '../interfaces/user-repository.interface';
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  UserWithEventCount,
  SAFE_USER_SELECT,
} from '../dtos/user-response.dto';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private prisma: PrismaService) {}

  async create(
    data: Prisma.UserCreateInput & { password: string },
  ): Promise<UserWithEventCount> {
    return await this.prisma.user.create({
      data: {
        ...data,
        password: data.password,
      },
      select: SAFE_USER_SELECT,
    });
  }

  async findById(id: string): Promise<UserWithEventCount | null> {
    return await this.prisma.user.findUnique({
      where: { id },
      select: SAFE_USER_SELECT,
    });
  }

  async findAll(): Promise<UserWithEventCount[]> {
    return await this.prisma.user.findMany({
      select: SAFE_USER_SELECT,
    });
  }

  async findByEmail(email: string): Promise<UserWithEventCount | null> {
    return this.prisma.user.findUnique({
      where: { email },
      select: SAFE_USER_SELECT,
    });
  }

  async update(
    id: string,
    data: Prisma.UserUpdateInput,
  ): Promise<UserWithEventCount> {
    return await this.prisma.user.update({
      where: { id },
      data,
      select: SAFE_USER_SELECT,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: { id },
    });
  }
}
