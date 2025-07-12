import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { DatabaseModule } from '../../database/database.module';
import { PrismaUserRepository } from './repositories/prisma-user.repository';
import { UserIRepository } from './interfaces/user-repository.interface';

@Module({
  imports: [DatabaseModule],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: UserIRepository,
      useClass: PrismaUserRepository,
    },
  ],
})
export class UserModule {}
