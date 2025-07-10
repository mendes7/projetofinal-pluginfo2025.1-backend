import { Module } from '@nestjs/common';
import { UserController } from './controllers/user.controller';
import { PrismaService } from './database/prisma.service';
import { UserIRepository } from './interfaces/user/user-repository';
import { PrismaUserRepository } from './repositories/prisma-user-repository';
import { UserService } from './services/user.service';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [
    UserService,
    PrismaService,
    {
      provide: UserIRepository,
      useClass: PrismaUserRepository,
    },
  ],
})
export class AppModule {}
