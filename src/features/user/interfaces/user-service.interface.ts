import { CreateUserDto } from '../dtos/user-create.dto';
import { UserResponseDto } from '../dtos/user-response.dto';
import { UserSearchDto } from '../dtos/user-search.dto';
import { UpdateUserDto } from '../dtos/user-update.dto';

export abstract class IUserService {
  abstract create(data: CreateUserDto): Promise<UserResponseDto>;
  abstract search(searchUser: UserSearchDto): Promise<UserResponseDto[]>;
  abstract delete(id: string): Promise<void>;
  abstract update(id: string, data: UpdateUserDto): Promise<UserResponseDto>;
}
