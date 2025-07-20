import { CreateUserDto } from '../dtos/user-create.dto';
import { UserResponseDto } from '../dtos/user-response.dto';
import { UserSearchDto } from '../dtos/user-search.dto';
import { UpdateUserDto } from '../dtos/user-update.dto';

export abstract class IUserService {
  abstract create(
    data: CreateUserDto,
    requestingUser: { role: string },
  ): Promise<UserResponseDto>;
  abstract search(searchUser: UserSearchDto): Promise<UserResponseDto[]>;
  abstract delete(
    id: string,
    requestingUser: { id: string; role: string },
  ): Promise<void>;
  abstract update(
    id: string,
    requestingUser: { id: string; role: string },
    data: UpdateUserDto,
  ): Promise<UserResponseDto>;
}
