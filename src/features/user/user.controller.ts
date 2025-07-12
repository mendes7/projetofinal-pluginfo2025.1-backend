import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserBody } from './dtos/create-user.dto';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private userService: UserService) {}

  @Post('user')
  async postUser(@Body() body: CreateUserBody) {
    const { name, email, password, age } = body;

    await this.userService.create(name, email, password, age);
  }
}
