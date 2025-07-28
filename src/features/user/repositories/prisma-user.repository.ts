import { PrismaService } from 'src/database/prisma.service';
import { IUserRepository } from '../interfaces/user-repository.interface';
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { UserResponseDto, SAFE_USER_SELECT } from '../dtos/user-response.dto';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private prisma: PrismaService) {}

  async create(
    data: Prisma.UserCreateInput & { password: string },
  ): Promise<UserResponseDto> {
    return await this.prisma.user.create({
      data: {
        ...data,
        password: data.password,
      },
      select: SAFE_USER_SELECT,
    });
  }

  async findById(id: string): Promise<UserResponseDto | null> {
    return await this.prisma.user.findUnique({
      where: { id },
      select: SAFE_USER_SELECT,
    });
  }

  async findAll(): Promise<UserResponseDto[]> {
    return await this.prisma.user.findMany({
      select: SAFE_USER_SELECT,
    });
  }

  async findByEmail(email: string): Promise<UserResponseDto | null> {
    return this.prisma.user.findUnique({
      where: { email },
      select: SAFE_USER_SELECT,
    });
  }

  async update(
    id: string,
    data: Prisma.UserUpdateInput,
  ): Promise<UserResponseDto> {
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
