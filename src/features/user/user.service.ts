import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { randomBytes } from 'crypto';
import { hash } from 'bcrypt';
import { IUserService } from './interfaces/user-service.interface';
import { IUserRepository } from './interfaces/user-repository.interface';
import { UserResponseDto, UserWithEventCount } from './dtos/user-response.dto';
import { CreateUserDto } from './dtos/user-create.dto';
import { UserSearchDto } from './dtos/user-search.dto';
import { UpdateUserDto } from './dtos/user-update.dto';
import { MailService } from '../../modules/mail/mail.service';

@Injectable()
export class UserService implements IUserService {
  constructor(
    private userRepository: IUserRepository,
    private readonly mailService: MailService,
  ) {}

  private mapToResponseDto(user: UserWithEventCount) {
    const { _count, ...userData } = user;
    return {
      ...userData,
      eventsCreated: _count.events,
    };
  }

  async create(
    data: CreateUserDto,
    requestingUser: { role: string },
  ): Promise<UserResponseDto> {
    if (requestingUser.role !== 'ADMIN') {
      throw new ForbiddenException('You are not authorized to create a user');
    }
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('Email already exists');
    }
    const tempPassword = randomBytes(4).toString('hex');
    const hashedPassword = await hash(tempPassword, 10);
    await this.mailService.sendInitialPassword(data.email, tempPassword);
    const createdUser = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    });
    return this.mapToResponseDto(createdUser);
  }

  async search(searchUser: UserSearchDto) {
    const { id, email } = searchUser;
    if (id) {
      const user = await this.userRepository.findById(id);
      if (!user) {
        throw new NotFoundException('User not found');
      }
      return [this.mapToResponseDto(user)];
    }
    if (email) {
      const user = await this.userRepository.findByEmail(email);
      if (!user) {
        throw new NotFoundException('User not found');
      }
      return [this.mapToResponseDto(user)];
    }
    const users = await this.userRepository.findAll();
    return users.map((user) => this.mapToResponseDto(user));
  }

  async update(
    id: string,
    requestingUser: { id: string; role: string },
    data: UpdateUserDto,
  ): Promise<UserResponseDto> {
    if (requestingUser.id !== id && requestingUser.role == 'EVENT_OWNER') {
      throw new ForbiddenException(
        'You are not authorized to update this user',
      );
    }
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (data.password) {
      data.password = await hash(data.password, 10);
    }
    const updatedUser = await this.userRepository.update(id, data);
    return this.mapToResponseDto(updatedUser);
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
