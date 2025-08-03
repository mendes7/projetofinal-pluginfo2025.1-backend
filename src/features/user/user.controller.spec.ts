import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { IUserService } from './interfaces/user-service.interface';
import { CreateUserDto } from './dtos/user-create.dto';
import { UserResponseDto } from './dtos/user-response.dto';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';

const mockUserService: IUserService = {
  create: jest.fn(),
  search: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('UserController', () => {
  let userController: UserController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: IUserService,
          useValue: mockUserService,
        },
      ],
    }).compile();
    userController = module.get<UserController>(UserController);
    jest.clearAllMocks();
  });
  it('should be defined', () => {
    expect(userController).toBeDefined();
  });

  describe('create', () => {
    it('should call userService.create with corret params and return the result', async () => {
      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
      };
      const loggedUser: AuthUserDto = {
        id: 'user-id',
        role: 'ADMIN',
        email: '',
      };
      const expectedResult: UserResponseDto = {
        id: '1',
        name: 'Test',
        email: 'test@test.com',
        age: 30,
        image: '',
        role: 'EVENT_OWNER',
        eventsCreated: 0,
        createdAt: new Date(),
      };

      jest
        .spyOn(mockUserService, 'create')
        .mockResolvedValueOnce(expectedResult);

      const result = await userController.create(createUserDto, {
        user: loggedUser,
      });
      expect(mockUserService.create).toHaveBeenCalledWith(
        createUserDto,
        loggedUser,
      );
      expect(result).toEqual(expectedResult);
    });
  });

  describe('seach', () => {
    it('should call userService.search with correct params and return the result', async () => {
      const searchDto = { email: 'test@test.com' };
      const expectedResult: UserResponseDto[] = [];
      jest
        .spyOn(mockUserService, 'search')
        .mockResolvedValueOnce(expectedResult);
      const result = await userController.search(searchDto);

      expect(mockUserService.search).toHaveBeenCalledWith(searchDto);
      expect(result).toEqual(expectedResult);
    });
  });
});
