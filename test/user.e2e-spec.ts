import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/database/prisma.service';
import { UserRole } from '@prisma/client';
import http from 'http';

describe('UserController (e2e)', () => {
  let app: INestApplication<http.Server>;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = moduleFixture.get<PrismaService>(PrismaService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    await prisma.user.deleteMany();
  });

  describe('/users (POST)', () => {
    it('should create a new user', async () => {
      const createUserDto = {
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        password: 'password123',
      };

      const response = await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201);

      expect(response.body).toEqual({
        id: expect.any(String) as unknown as string,
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        role: UserRole.EVENT_OWNER,
      });

      const userInDb = await prisma.user.findUnique({
        where: { email: 'test@example.com' },
      });
      expect(userInDb).toBeDefined();
      expect(userInDb).not.toBeNull();
      expect(userInDb!.name).toBe('Test User');
    });

    it('should return 409 conflict if email already exists', async () => {
      await prisma.user.create({
        data: {
          name: 'Existing User',
          email: 'existing@example.com',
          age: 30,
          password: 'password123',
          role: UserRole.EVENT_OWNER,
        },
      });

      const createUserDto = {
        name: 'Test User',
        email: 'existing@example.com',
        age: 25,
        password: 'password123',
      };

      await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(409);
    });
  });
});
