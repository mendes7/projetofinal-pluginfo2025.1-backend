import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  ApiResponses,
  EntityApiResponses,
} from 'src/common/swagger/api-responses';
import { AuthGuard } from '@nestjs/passport';
import { IAuthService } from './interfaces/auth-service.interface';
import { LoginDto } from './dtos/auth-login.dto';
import { AuthUserDto, LoginResponseDto } from './dtos/auth-response.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private authService: IAuthService) {}

  @Post('login')
  @ApiOperation({
    summary: 'User login',
    description: 'Authenticate user and return JWT token',
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Successful login',
    type: LoginResponseDto,
  })
  @EntityApiResponses.UserNotFound()
  @ApiResponses.Unauthorized()
  async login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  @ApiOperation({
    summary: 'Get user profile',
    description: 'Returns authenticated user data from JWT token',
  })
  @ApiResponse({
    status: 200,
    description: 'User profile data',
    type: AuthUserDto,
  })
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  getProfile(@Request() req: { user: AuthUserDto }) {
    return req.user;
  }
}
