import { Injectable, ConflictException } from '@nestjs/common';
import { UserIService } from './interfaces/user-service.interface';
import { UserIRepository } from './interfaces/user-repository.interface';
import { User } from '@prisma/client';

@Injectable()
export class UserService implements UserIService {
  constructor(private userIRepository: UserIRepository) {}

  async create(name: string, email: string, password: string, age: number) {
    const existing = await this.userIRepository.findByEmail(email);
    if (existing) {
      throw new ConflictException('Email already exists');
    }

    await this.userIRepository.create(name, email, password, age);
  }

  findByEmail(email: string): Promise<User | null> {
    return this.userIRepository.findByEmail(email);
  }
}
