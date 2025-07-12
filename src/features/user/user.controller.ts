import { Body, Controller, Post, Get } from '@nestjs/common';
import { CreateUserDto } from './dtos/user-create.dto';
import { IUserService } from './interfaces/user-service.interface';
import { UserResponseDto } from './dtos/user-response.dto';

@Controller()
export class UserController {
  constructor(private userService: IUserService) {}

  @Post('users')
  async postUser(@Body() body: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.userService.create(body);
    return user;
  }

  @Get('users')
  async getAll() {
    return await this.userService.getAll();
  }
}
