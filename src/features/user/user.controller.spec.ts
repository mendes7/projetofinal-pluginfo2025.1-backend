import { Test } from '@nestjs/testing';
import { UserService } from './user.service';
import { IUserRepository } from './interfaces/user-repository.interface';
import { CreateUserDto } from './dtos/user-create.dto';
import { ConflictException } from '@nestjs/common';
import { MailService } from '../../modules/mail/mail.service';
import { UserWithEventCount } from './dtos/user-response.dto';

const mockMailService = {
  sendInitialPassword: jest.fn().mockResolvedValue(true),
};

describe('UserService', () => {
  let userService: UserService;
  let userRepository: IUserRepository;

  const mockUserFromRepo: UserWithEventCount = {
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    age: 25,
    role: 'EVENT_OWNER',
    image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
    createdAt: new Date(),
    _count: { events: 5 },
  };

  const expectedUserResponse = {
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    age: 25,
    role: 'EVENT_OWNER',
    image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
    createdAt: mockUserFromRepo.createdAt,
    eventsCreated: 5,
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UserService,
        { provide: MailService, useValue: mockMailService },
        {
          provide: IUserRepository,
          useValue: {
            create: jest.fn().mockResolvedValue(mockUserFromRepo),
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

      const requestingUser = { role: 'ADMIN' };
      const result = await userService.create(createUserDto, requestingUser);
      expect(result).toEqual(expectedUserResponse);
    });

    it('should throw ConflictException if email already exists', async () => {
      jest
        .spyOn(userRepository, 'findByEmail')
        .mockResolvedValueOnce(mockUserFromRepo);

      const createUserDto: CreateUserDto = {
        name: 'Another User',
        email: 'test@example.com',
        age: 30,
        image: 'https://example.com/image.png',
      };

      const requestingUser = { role: 'ADMIN' };

      await expect(
        userService.create(createUserDto, requestingUser),
      ).rejects.toThrow(ConflictException);
    });
  });
});
