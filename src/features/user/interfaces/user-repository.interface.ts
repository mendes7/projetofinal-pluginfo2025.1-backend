import { CreateUserDto } from '../dtos/user-create.dto';
import { UserResponseDto } from '../dtos/user-response.dto';

export abstract class IUserRepository {
  abstract create(data: CreateUserDto): Promise<UserResponseDto>;
  abstract findAll(): Promise<UserResponseDto[]>;
  abstract findByEmail(email: string): Promise<UserResponseDto | null>;
}
