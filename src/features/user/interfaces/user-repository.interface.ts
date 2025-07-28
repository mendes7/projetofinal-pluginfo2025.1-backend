import { CreateUserDto } from '../dtos/user-create.dto';
import { UserResponseDto } from '../dtos/user-response.dto';
import { UpdateUserDto } from '../dtos/user-update.dto';

export abstract class IUserRepository {
  abstract create(
    data: CreateUserDto & { password: string },
  ): Promise<UserResponseDto>;
  abstract findById(id: string): Promise<UserResponseDto | null>;
  abstract findByEmail(email: string): Promise<UserResponseDto | null>;
  abstract findAll(): Promise<UserResponseDto[]>;
  abstract update(id: string, data: UpdateUserDto): Promise<UserResponseDto>;
  abstract delete(id: string): Promise<void>;
}
