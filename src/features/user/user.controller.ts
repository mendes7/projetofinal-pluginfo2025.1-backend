import {
  Body,
  Controller,
  Post,
  Get,
  Query,
  Delete,
  Patch,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/user-create.dto';
import { IUserService } from './interfaces/user-service.interface';
import { UserResponseDto } from './dtos/user-response.dto';
import { UserSearchDto } from './dtos/user-search.dto';
import { UpdateUserDto } from './dtos/user-update.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: IUserService) {}

  @Post()
  async create(@Body() body: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.userService.create(body);
    return user;
  }

  @Get()
  async search(@Query() searchUser: UserSearchDto) {
    return await this.userService.search(searchUser);
  }

  @Delete()
  async delete(@Query('id') id: string): Promise<void> {
    return await this.userService.delete(id);
  }

  @Patch()
  async update(
    @Query('id') id: string,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return await this.userService.update(id, body);
  }
}
