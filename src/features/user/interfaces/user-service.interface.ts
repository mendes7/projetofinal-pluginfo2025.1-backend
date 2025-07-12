import { CreateUserDto } from '../dtos/user-create.dto';
import { UserResponseDto } from '../dtos/user-response.dto';

export abstract class IUserService {
  abstract create(data: CreateUserDto): Promise<UserResponseDto>;
  abstract getAll(): Promise<UserResponseDto[]>;
  abstract getByEmail(email: string): Promise<UserResponseDto | null>;
}
