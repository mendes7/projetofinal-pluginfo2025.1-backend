import { Test } from '@nestjs/testing';
import { UserController } from './user.controller';
import { IUserService } from './interfaces/user-service.interface';
import { CreateUserDto } from './dtos/user-create.dto';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';

describe('UserController', () => {
  let userController: UserController;
  let userService: IUserService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: IUserService,
          useValue: {
            create: jest.fn().mockResolvedValue({
              id: '1',
              name: 'Test User',
              email: 'test@example.com',
              age: 25,
              role: 'EVENT_OWNER',
              image:
                'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
              eventsCreated: 0,
            }),
          },
        },
      ],
    }).compile();

    userController = moduleRef.get<UserController>(UserController);
    userService = moduleRef.get<IUserService>(IUserService);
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
        user: {
          role: 'ADMIN',
        } as AuthUserDto,
      };

      const result = await userController.create(createUserDto, requestingUser);

      expect(result).toEqual({
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        role: 'EVENT_OWNER',
        image: 'https://avatars.githubusercontent.com/u/1021906?s=280&v=4',
        eventsCreated: 0,
      });
      const createSpy = jest.spyOn(userService, 'create');
      expect(createSpy).toHaveBeenCalledWith(
        createUserDto,
        requestingUser.user,
      );
      createSpy.mockRestore();
    });
  });
});
