import { Test } from '@nestjs/testing';
import { UserService } from './user.service';
import { IUserRepository } from './interfaces/user-repository.interface';
import { CreateUserDto } from './dtos/user-create.dto';
import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';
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
            findById: jest.fn().mockResolvedValue(mockUserFromRepo),
            update: jest.fn().mockResolvedValue(mockUserFromRepo),
            delete: jest.fn().mockResolvedValue(undefined),
            findAll: jest.fn().mockResolvedValue([mockUserFromRepo]),
          },
        },
      ],
    }).compile();

    userService = moduleRef.get<UserService>(UserService);
    userRepository = moduleRef.get<IUserRepository>(IUserRepository);
  });

  describe('create', () => {
    it('should create a new user and map the response correctly', async () => {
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

      expect(result).toEqual(expectedUserResponse);
    });

    it('should throw ForbiddenException when a common user tries create a user', async () => {
      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
      };

      const requestingUser = {
        role: 'EVENT_OWNER',
      } as AuthUserDto;

      await expect(
        userService.create(createUserDto, requestingUser),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should throw ConflictException if email already exists', async () => {
      jest
        .spyOn(userRepository, 'findByEmail')
        .mockResolvedValueOnce(mockUserFromRepo);
      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: 'test@example.com',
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

  describe('update', () => {
    it('should be able to update a user', async () => {
      const userId = '1';
      const updatedUserDto = { name: 'Updated Name' };
      const requestingUser = { id: '1', role: 'ADMIN' };
      const updatedUserFromRepo = { ...mockUserFromRepo, name: 'Updated Name' };
      const expectedResponse = {
        ...expectedUserResponse,
        name: 'Updated Name',
      };
      jest
        .spyOn(userRepository, 'update')
        .mockResolvedValueOnce(updatedUserFromRepo);
      const result = await userService.update(
        userId,
        requestingUser,
        updatedUserDto,
      );
      expect(userRepository.update).toHaveBeenCalledWith(
        userId,
        updatedUserDto,
      );
      expect(result).toEqual(expectedResponse);
    });

    it('should throw NotFoundException when user does not exist', async () => {
      const userId = 'dont_exists_id';
      const updatedUserDto = { name: 'Updated Name' };
      const requestingUser = { id: '1', role: 'ADMIN' };
      jest.spyOn(userRepository, 'findById').mockResolvedValueOnce(null);
      await expect(
        userService.update(userId, requestingUser, updatedUserDto),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw ForbiddenException when a user tries to update another user account', async () => {
      const userId = '1';
      const updatedUserDto = { name: 'Updated Name' };
      const requestingUser = { id: '2', role: 'EVENT_OWNER' };
      jest
        .spyOn(userRepository, 'findById')
        .mockResolvedValueOnce(mockUserFromRepo);
      await expect(
        userService.update(userId, requestingUser, updatedUserDto),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('delete', () => {
    it('should be to delete a user', async () => {
      const userId = '1';
      const requestingUser = { id: '1', role: 'EVENT_OWNER' };
      jest
        .spyOn(userRepository, 'findById')
        .mockResolvedValueOnce(mockUserFromRepo);
      await userService.delete(userId, requestingUser);
      expect(userRepository.delete).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFoundException when user does not exist', async () => {
      const userId = 'id_not_exists';
      const requestingUser = { id: '1', role: 'EVENT_OWNER' };
      jest.spyOn(userRepository, 'findById').mockResolvedValueOnce(null);
      await expect(userService.delete(userId, requestingUser)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw ForbiddenException when a user tries to delete another user account', async () => {
      const userId = '1';
      const requestingUser = { id: '2', role: 'EVENT_OWNER' };
      jest
        .spyOn(userRepository, 'findById')
        .mockResolvedValueOnce(mockUserFromRepo);
      await expect(userService.delete(userId, requestingUser)).rejects.toThrow(
        ForbiddenException,
      );
      expect(userRepository.delete).not.toHaveBeenCalled();
    });
  });

  describe('search', () => {
    it('should return a user when searching by a valid id', async () => {
      const searchDto = { id: '1' };
      jest
        .spyOn(userRepository, 'findById')
        .mockResolvedValueOnce(mockUserFromRepo);

      const result = await userService.search(searchDto);

      expect(userRepository.findById).toHaveBeenCalledWith(searchDto.id);
      expect(result).toEqual([expectedUserResponse]);
    });

    it('should throw NotFoundException when searching by a invalid id', async () => {
      const searchDto = { id: 'invalid' };
      jest.spyOn(userRepository, 'findById').mockResolvedValueOnce(null);
      await expect(userService.search(searchDto)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should return a user when searching a valid email', async () => {
      const searchDto = { email: 'test@example.com' };
      jest
        .spyOn(userRepository, 'findByEmail')
        .mockResolvedValueOnce(mockUserFromRepo);
      const result = await userService.search(searchDto);
      expect(userRepository.findByEmail).toHaveBeenCalledWith(searchDto.email);
      expect(result).toEqual([expectedUserResponse]);
    });

    it('should throw NotFoundException when searching by a invalid email', async () => {
      const searchDto = { email: 'invalid@example.com' };
      jest.spyOn(userRepository, 'findByEmail').mockResolvedValueOnce(null);
      await expect(userService.search(searchDto)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should return all users', async () => {
      jest
        .spyOn(userRepository, 'findAll')
        .mockResolvedValueOnce([mockUserFromRepo]);
      const result = await userService.search({});
      expect(userRepository.findAll).toHaveBeenCalled();
      expect(result).toEqual([expectedUserResponse]);
    });
  });
});
