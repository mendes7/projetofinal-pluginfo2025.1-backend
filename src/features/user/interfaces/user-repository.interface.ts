import { CreateUserDto } from '../dtos/user-create.dto';
import { UserWithEventCount } from '../dtos/user-response.dto';
import { UpdateUserDto } from '../dtos/user-update.dto';

export abstract class IUserRepository {
  abstract create(
    data: CreateUserDto & { password: string },
  ): Promise<UserWithEventCount>;
  abstract findById(id: string): Promise<UserWithEventCount | null>;
  abstract findByEmail(email: string): Promise<UserWithEventCount | null>;
  abstract findAll(): Promise<UserWithEventCount[]>;
  abstract update(id: string, data: UpdateUserDto): Promise<UserWithEventCount>;
  abstract delete(id: string): Promise<void>;
}
