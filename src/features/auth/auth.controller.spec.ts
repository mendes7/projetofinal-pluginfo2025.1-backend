import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { IAuthService } from './interfaces/auth-service.interface';
import { LoginDto } from './dtos/auth-login.dto';
import { AuthUserDto, LoginResponseDto } from './dtos/auth-response.dto';
import { RequestPasswordResetDto } from './dtos/request-password-reset.dto';
import { ResetPasswordDto } from './dtos/reset-password.dto';

const mockAuthService: IAuthService = {
  login: jest.fn(),
  requestPasswordReset: jest.fn(),
  resetPassword: jest.fn(),
};

describe('AuthController', () => {
  let authController: AuthController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: IAuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();
    authController = module.get<AuthController>(AuthController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(authController).toBeDefined();
  });

  describe('login', () => {
    it('should call authService.login and return an acess token', async () => {
      const loginDto: LoginDto = {
        email: 'test@test.com',
        password: 'password',
      };
      const expectResult: LoginResponseDto = { access_token: 'mock.jwt.token' };

      jest.spyOn(mockAuthService, 'login').mockResolvedValueOnce(expectResult);
      const result = await authController.login(loginDto);

      expect(mockAuthService.login).toHaveBeenCalledWith(loginDto);
      expect(result).toEqual(expectResult);
    });
  });

  describe('getProfile', () => {
    it('should return the user data from the request', () => {
      const mockUser: AuthUserDto = {
        id: '1',
        email: 'test@test.com',
        role: 'EVENT_OWNER',
      };
      const mockRequest = { user: mockUser };

      const result = authController.getProfile(mockRequest);

      expect(result).toEqual(mockUser);
    });
  });

  describe('requestReset', () => {
    it('should call authService.requestPasswordReset and return a success message', async () => {
      const requestResetDto: RequestPasswordResetDto = {
        email: 'test@test.com',
      };
      jest
        .spyOn(mockAuthService, 'requestPasswordReset')
        .mockResolvedValueOnce(undefined);

      const result = await authController.requestReset(requestResetDto);

      expect(mockAuthService.requestPasswordReset).toHaveBeenCalledWith(
        requestResetDto.email,
      );
      expect(result).toEqual({
        success: true,
        message:
          'If this email is registered, you will receive a reset link shortly',
      });
    });
  });

  describe('resetPassword', () => {
    it('should call authService.resetPassword and return a success message', async () => {
      const resetDto: ResetPasswordDto = {
        token: 'valid-token',
        newPassword: 'newPassword123',
      };
      jest
        .spyOn(mockAuthService, 'resetPassword')
        .mockResolvedValueOnce(undefined);

      const result = await authController.resetPassword(resetDto);

      expect(mockAuthService.resetPassword).toHaveBeenCalledWith(
        resetDto.token,
        resetDto.newPassword,
      );
      expect(result).toEqual({ message: 'Password successfully reset' });
    });
  });
});
