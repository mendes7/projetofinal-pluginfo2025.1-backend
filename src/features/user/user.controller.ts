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

@Controller()
export class UserController {
  constructor(private userService: IUserService) {}

  @Post('users')
  async create(@Body() body: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.userService.create(body);
    return user;
  }

  @Get('users')
  async search(@Query() searchUser: UserSearchDto) {
    return await this.userService.search(searchUser);
  }

  @Delete('users')
  async delete(@Query('id') id: string): Promise<void> {
    return await this.userService.delete(id);
  }

  @Patch('users')
  async update(
    @Query('id') id: string,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return await this.userService.update(id, body);
  }
}
