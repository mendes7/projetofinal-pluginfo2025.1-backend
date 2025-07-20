import {
  Body,
  Controller,
  Post,
  Get,
  Query,
  Delete,
  Patch,
  Request,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/user-create.dto';
import { IUserService } from './interfaces/user-service.interface';
import { UserResponseDto } from './dtos/user-response.dto';
import { UserSearchDto } from './dtos/user-search.dto';
import { UpdateUserDto } from './dtos/user-update.dto';
import { AuthGuard } from '@nestjs/passport';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: IUserService) {}

  @Post()
  async create(
    @Body() body: CreateUserDto,
    @Request() req: { user: AuthUserDto },
  ): Promise<UserResponseDto> {
    const loggedUser = req.user;
    const user = await this.userService.create(body, loggedUser);
    return user;
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async search(@Query() searchUser: UserSearchDto) {
    return await this.userService.search(searchUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete()
  async delete(
    @Query('id') id: string,
    @Request() req: { user: AuthUserDto },
  ): Promise<void> {
    const loggedUser = req.user;
    return await this.userService.delete(id, loggedUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch()
  async update(
    @Query('id') id: string,
    @Request() req: { user: AuthUserDto },
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const loggedUser = req.user;
    return await this.userService.update(id, loggedUser, body);
  }
}
