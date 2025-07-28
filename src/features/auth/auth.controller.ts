import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
  ForbiddenException,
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
import { RequestPasswordResetDto } from './dtos/request-password-reset.dto';
import { ResetPasswordDto } from './dtos/reset-password.dto';
import { SendInitialPasswordDto } from './dtos/initial-password.dto';
import { Throttle } from '@nestjs/throttler';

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

  @Post('request-reset')
  @Throttle({ default: { limit: 3, ttl: 3600000 } })
  @ApiOperation({
    summary: 'Request password reset',
    description:
      'Sends a reset link to the email if it exists. For security reasons, always returns success even if email is not registered.',
  })
  @ApiBody({
    type: RequestPasswordResetDto,
    description: 'Email address to send reset instructions',
  })
  @ApiResponse({
    status: 200,
    description:
      'If the email exists, a reset link will be sent. Response is always successful to prevent email enumeration.',
    schema: {
      example: {
        success: true,
        message:
          'If this email is registered, you will receive a reset link shortly',
      },
    },
  })
  @ApiResponses.BadRequest()
  async requestReset(@Body() requestResetDto: RequestPasswordResetDto) {
    await this.authService.requestPasswordReset(requestResetDto.email);
    return {
      success: true,
      message:
        'If this email is registered, you will receive a reset link shortly',
    };
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password using token' })
  @ApiBody({ type: ResetPasswordDto })
  @ApiResponse({
    status: 200,
    description: 'Password reset successfully',
    schema: {
      example: { message: 'Password reset successfully' },
    },
  })
  @ApiResponses.BadRequest()
  async resetPassword(@Body() data: ResetPasswordDto) {
    await this.authService.resetPassword(data.token, data.newPassword);
    return { message: 'Password successfully reset' };
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Post('send-initial-password')
  @ApiOperation({ summary: 'Send initial password to new user' })
  @ApiBody({ type: SendInitialPasswordDto })
  @ApiResponse({
    status: 200,
    description: 'Initial password sent by email',
    schema: {
      example: {
        success: true,
        message: 'Initial password sent by email',
      },
    },
  })
  @EntityApiResponses.UserNotFound()
  async sendInitialPassword(
    @Body() dto: SendInitialPasswordDto,
    @Request() req: { user: AuthUserDto },
  ) {
    if (!req.user || req.user.role !== 'ADMIN') {
      throw new ForbiddenException('Only admins can send initial passwords');
    }

    await this.authService.sendInitialPassword(dto.email);
    return {
      success: true,
      message: 'Initial password sent by email',
    };
  }
}
