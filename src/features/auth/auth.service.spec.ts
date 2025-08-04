import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { IAuthRepository } from './interfaces/auth-repository.interface';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../../modules/mail/mail.service';
import { compare } from 'bcrypt';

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
  });
});
