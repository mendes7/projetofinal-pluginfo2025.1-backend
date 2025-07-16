import { Injectable, ConflictException } from '@nestjs/common';
import { IUserService } from './interfaces/user-service.interface';
import { IUserRepository } from './interfaces/user-repository.interface';
import { UserResponseDto } from './dtos/user-response.dto';
import { CreateUserDto } from './dtos/user-create.dto';
import { UserSearchDto } from './dtos/user-search.dto';
import { hash } from 'bcrypt';
import { UpdateUserDto } from './dtos/user-update.dto';

@Injectable()
export class UserService implements IUserService {
  constructor(private userRepository: IUserRepository) {}

  async create(data: CreateUserDto): Promise<UserResponseDto> {
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('Email already exists');
    }
    const hashedPassword = await hash(data.password, 10);
    return this.userRepository.create({
      ...data,
      password: hashedPassword,
    });
  }

  async search(searchUser: UserSearchDto) {
    const { id, email } = searchUser;
    if (id) {
      const user = await this.userRepository.findById(id);
      if (user) {
        return [user];
      }
      return [];
    }
    if (email) {
      const user = await this.userRepository.findByEmail(email);
      if (user) {
        return [user];
      }
      return [];
    }
    return this.userRepository.findAll();
  }

  async update(id: string, data: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new ConflictException('User not found');
    }
    if (data.password) {
      data.password = await hash(data.password, 10);
    }
    return this.userRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new ConflictException('User not found');
    }
    await this.userRepository.delete(id);
  }
}
