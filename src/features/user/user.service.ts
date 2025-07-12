import { Injectable, ConflictException } from '@nestjs/common';
import { IUserService } from './interfaces/user-service.interface';
import { IUserRepository } from './interfaces/user-repository.interface';
import { UserResponseDto } from './dtos/user-response.dto';
import { CreateUserDto } from './dtos/user-create.dto';

@Injectable()
export class UserService implements IUserService {
  constructor(private userRepository: IUserRepository) {}

  async create(data: CreateUserDto): Promise<UserResponseDto> {
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('Email already exists');
    }
    return this.userRepository.create(data);
  }

  async getAll(): Promise<UserResponseDto[]> {
    return this.userRepository.findAll();
  }

  async getByEmail(email: string): Promise<UserResponseDto | null> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new ConflictException(`User with email ${email} not found`);
    }
    return user;
  }
}
