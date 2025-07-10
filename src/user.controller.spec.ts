import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './controllers/user.controller';
import { UserService } from './services/user.service';

describe('UserController', () => {
  let userController: UserController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [UserService],
    }).compile();

    userController = app.get<UserController>(UserController);
  });

  describe('User Controller', () => {
    it('should create and return status 201', async () => {
      const testBody = {
        name: 'Test User',
        email: 'testuser@example.com',
        password: 'securePassword123',
        age: 30,
      };

      const mockResponse = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await userController.postUser(testBody);

      expect(mockResponse.status).toHaveBeenCalledWith(201);
      expect(mockResponse.json).toHaveBeenCalled();
    });
  });
});
