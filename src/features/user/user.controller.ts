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
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  ApiResponses,
  EntityApiResponses,
} from '../../common/swagger/api-responses';
import { CreateUserDto } from './dtos/user-create.dto';
import { IUserService } from './interfaces/user-service.interface';
import { UserResponseDto } from './dtos/user-response.dto';
import { UserSearchDto } from './dtos/user-search.dto';
import { UpdateUserDto } from './dtos/user-update.dto';
import { AuthGuard } from '@nestjs/passport';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';

@ApiBearerAuth()
@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: IUserService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({
    status: 201,
    description: 'User successfully created',
    type: UserResponseDto,
  })
  @ApiResponses.BadRequest()
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  @EntityApiResponses.EmailConflict()
  async create(
    @Body() body: CreateUserDto,
    @Request() req: { user: AuthUserDto },
  ): Promise<UserResponseDto> {
    const loggedUser = req.user;
    return await this.userService.create(body, loggedUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  @ApiOperation({ summary: 'Search users' })
  @ApiQuery({
    name: 'searchUser',
    type: UserSearchDto,
    required: false,
    description: 'Search filters',
  })
  @ApiResponse({
    status: 200,
    description: 'List of users matching criteria',
    type: [UserResponseDto],
  })
  @ApiResponses.Unauthorized()
  async search(@Query() searchUser: UserSearchDto) {
    return await this.userService.search(searchUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete()
  @ApiOperation({ summary: 'Delete a user' })
  @ApiQuery({
    name: 'id',
    type: String,
    description: 'ID of the user to delete',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'User successfully deleted',
  })
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  @EntityApiResponses.UserNotFound()
  async delete(
    @Query('id') id: string,
    @Request() req: { user: AuthUserDto },
  ): Promise<void> {
    const loggedUser = req.user;
    return await this.userService.delete(id, loggedUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch()
  @ApiOperation({ summary: 'Update a user' })
  @ApiBody({ type: UpdateUserDto })
  @ApiQuery({
    name: 'id',
    type: String,
    description: 'ID of the user to update',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'User successfully updated',
    type: UserResponseDto,
  })
  @ApiResponses.BadRequest()
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  @EntityApiResponses.UserNotFound()
  @EntityApiResponses.EmailConflict()
  async update(
    @Query('id') id: string,
    @Request() req: { user: AuthUserDto },
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const loggedUser = req.user;
    return await this.userService.update(id, loggedUser, body);
  }
}
