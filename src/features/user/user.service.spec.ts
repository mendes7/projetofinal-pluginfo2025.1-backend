import { Test } from '@nestjs/testing';
import { UserService } from './user.service';
import { IUserRepository } from './interfaces/user-repository.interface';
import { CreateUserDto } from './dtos/user-create.dto';
import { ConflictException } from '@nestjs/common';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';
import { MailService } from '../../modules/mail/mail.service';

const mockMailService = {
  sendInitialPassword: jest.fn().mockResolvedValue(true),
};

describe('UserService', () => {
  let userService: UserService;
  let userRepository: IUserRepository;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: MailService,
          useValue: mockMailService,
        },
        {
          provide: IUserRepository,
          useValue: {
            create: jest.fn().mockResolvedValue({
              id: '1',
              name: 'Test User',
              email: 'test@example.com',
              age: 25,
              role: 'EVENT_OWNER',
              image:
                'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
              _count: 0,
            }),
            findByEmail: jest.fn().mockResolvedValue(null),
          },
        },
      ],
    }).compile();

    userService = moduleRef.get<UserService>(UserService);
    userRepository = moduleRef.get<IUserRepository>(IUserRepository);
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
      };

      const requestingUser = {
        role: 'ADMIN',
      } as AuthUserDto;

      const result = await userService.create(createUserDto, requestingUser);

      expect(mockMailService.sendInitialPassword).toHaveBeenCalledWith(
        createUserDto.email,
        expect.any(String),
      );

      const findByEmailSpy = jest.spyOn(userRepository, 'findByEmail');
      expect(findByEmailSpy).toHaveBeenCalledWith(createUserDto.email);
      findByEmailSpy.mockRestore();

      const createSpy = jest.spyOn(userRepository, 'create');
      expect(createSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          name: createUserDto.name,
          email: createUserDto.email,
          age: createUserDto.age,
        }),
      );
      createSpy.mockRestore();

      expect(result).toEqual({
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        role: 'EVENT_OWNER',
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
        _count: 0,
      });
    });

    it('should throw ConflictException if email already exists', async () => {
      jest.spyOn(userRepository, 'findByEmail').mockResolvedValueOnce({
        id: '2',
        name: 'Existing User',
        email: 'existing@example.com',
        age: 30,
        role: 'EVENT_OWNER',
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
        createdAt: new Date(),
        _count: { events: 1 },
      });

      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: 'existing@example.com',
        age: 25,
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
      };

      const requestingUser = {
        role: 'ADMIN',
      } as AuthUserDto;

      await expect(
        userService.create(createUserDto, requestingUser),
      ).rejects.toThrow(ConflictException);
    });
  });
});
