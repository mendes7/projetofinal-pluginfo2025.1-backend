import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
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

  async create(
    data: CreateUserDto,
    requestingUser: { role: string },
  ): Promise<UserResponseDto> {
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('Email already exists');
    }
    if (requestingUser.role !== 'ADMIN') {
      throw new ForbiddenException('You are not authorized to create a user');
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
      throw new NotFoundException('User not found');
    }
    if (email) {
      const user = await this.userRepository.findByEmail(email);
      if (user) {
        return [user];
      }
      throw new NotFoundException('User not found');
    }
    return this.userRepository.findAll();
  }

  async update(
    id: string,
    requestingUser: { id: string; role: string },
    data: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (requestingUser.id !== id && requestingUser.role !== 'ADMIN') {
      throw new ForbiddenException(
        'You are not authorized to update this user',
      );
    }
    if (data.password) {
      data.password = await hash(data.password, 10);
    }
    return this.userRepository.update(id, data);
  }

  async delete(
    id: string,
    requestingUser: { id: string; role: string },
  ): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (requestingUser.id !== id && requestingUser.role !== 'ADMIN') {
      throw new ForbiddenException(
        'You are not authorized to delete this user',
      );
    }
    await this.userRepository.delete(id);
  }
}
