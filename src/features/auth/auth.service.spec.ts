import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { IAuthRepository } from './interfaces/auth-repository.interface';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../../modules/mail/mail.service';
import { compare, hash } from 'bcrypt';
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes } from 'crypto';

jest.mock('bcrypt');
jest.mock('crypto');

const mockAuthRepository: IAuthRepository = {
  findByEmail: jest.fn(),
  findById: jest.fn(),
  deleteResetTokensByEmail: jest.fn(),
  createResetToken: jest.fn(),
  findPasswordResetToken: jest.fn(),
  updatePassword: jest.fn(),
  invalidateToken: jest.fn(),
};

const mockJwtService = {
  sign: jest.fn(),
};

const mockMailService = {
  sendPasswordResetEmail: jest.fn(),
};

describe('AuthService', () => {
  let authService: AuthService;
  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: IAuthRepository, useValue: mockAuthRepository },
        { provide: JwtService, useValue: mockJwtService },
        { provide: MailService, useValue: mockMailService },
      ],
    }).compile();
    authService = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });
  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  describe('validateUser', () => {
    it('should return user data if credentials are valid', async () => {
      const mockUser = {
        id: '1',
        email: 'test@test.com',
        password: 'hashedPassword',
        role: 'EVENT_OWNER',
      };
      (mockAuthRepository.findByEmail as jest.Mock).mockResolvedValueOnce(
        mockUser,
      );
      (compare as jest.Mock).mockResolvedValue(true);

      const result = await authService.validateUser(
        'test@test.com',
        'password',
      );

      expect(result).toEqual(mockUser);
      expect(mockAuthRepository.findByEmail).toHaveBeenCalledWith(
        'test@test.com',
      );
      expect(compare).toHaveBeenCalledWith('password', 'hashedPassword');
    });

    it('should throw NotFoundException if user does not exist', async () => {
      (mockAuthRepository.findByEmail as jest.Mock).mockResolvedValue(null);
      await expect(
        authService.validateUser('test@test.com', 'password'),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw UnauthorizedException if password does not match', async () => {
      const mockUser = {
        id: '1',
        email: 'test@test.com',
        password: 'hashedPassword',
      };
      (mockAuthRepository.findByEmail as jest.Mock).mockResolvedValue(mockUser);
      (compare as jest.Mock).mockResolvedValue(false);

      await expect(
        authService.validateUser('test@test.com', 'wrongPassword'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('login', () => {
    it('should return an access token on successful login', async () => {
      const mockUser = { id: '1', email: 'test@test.com', role: 'EVENT_OWNER' };
      const mockToken = 'mock.jwt.token';

      jest.spyOn(authService, 'validateUser').mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue(mockToken);
      const result = await authService.login({
        email: 'test@test.com',
        password: 'password',
      });

      expect(result).toEqual({ access_token: mockToken });
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        id: '1',
        email: 'test@test.com',
        role: 'EVENT_OWNER',
      });
    });
  });

  describe('requestPasswordReset', () => {
    it('should create and send a reset token if user exists', async () => {
      const mockUser = { id: '1', email: 'test@test.com' };
      (mockAuthRepository.findByEmail as jest.Mock).mockResolvedValue(mockUser);
      (randomBytes as jest.Mock).mockReturnValue({
        toString: () => 'mock_reset_token',
      });

      await authService.requestPasswordReset('test@test.com');

      expect(mockAuthRepository.deleteResetTokensByEmail).toHaveBeenCalledWith(
        'test@test.com',
      );
      expect(mockAuthRepository.createResetToken).toHaveBeenCalled();
      expect(mockMailService.sendPasswordResetEmail).toHaveBeenCalledWith(
        'test@test.com',
        'mock_reset_token',
      );
    });

    it('should do nothing if user does not exist', async () => {
      (mockAuthRepository.findByEmail as jest.Mock).mockResolvedValue(null);

      await authService.requestPasswordReset('notfound@test.com');

      expect(
        mockAuthRepository.deleteResetTokensByEmail,
      ).not.toHaveBeenCalled();
      expect(mockAuthRepository.createResetToken).not.toHaveBeenCalled();
      expect(mockMailService.sendPasswordResetEmail).not.toHaveBeenCalled();
    });
  });

  describe('resetPassword', () => {
    it('should update password and invalidate token if token is valid', async () => {
      const mockToken = {
        email: 'test@test.com',
        expiresAt: new Date(Date.now() + 100000),
      };
      (
        mockAuthRepository.findPasswordResetToken as jest.Mock
      ).mockResolvedValue(mockToken);
      (hash as jest.Mock).mockResolvedValue('new_hashed_password');

      await authService.resetPassword('valid_token', 'new_password');

      expect(mockAuthRepository.updatePassword).toHaveBeenCalledWith(
        'test@test.com',
        'new_hashed_password',
      );
      expect(mockAuthRepository.invalidateToken).toHaveBeenCalledWith(
        'valid_token',
      );
    });

    it('should throw BadRequestException if token is invalid', async () => {
      (
        mockAuthRepository.findPasswordResetToken as jest.Mock
      ).mockResolvedValue(null);
      await expect(
        authService.resetPassword('invalid_token', 'new_password'),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw UnauthorizedException if token is expired', async () => {
      const mockToken = { expiresAt: new Date(Date.now() - 100000) };
      (
        mockAuthRepository.findPasswordResetToken as jest.Mock
      ).mockResolvedValue(mockToken);
      await expect(
        authService.resetPassword('expired_token', 'new_password'),
      ).rejects.toThrow(UnauthorizedException);
      expect(mockAuthRepository.invalidateToken).toHaveBeenCalledWith(
        'expired_token',
      );
    });
  });
});
