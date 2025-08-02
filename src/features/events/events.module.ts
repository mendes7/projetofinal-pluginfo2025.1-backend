import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { DatabaseModule } from 'src/database/database.module';
import { IEventRepository } from './interface/event-repository.interface';
import { PrismaEventRepository } from './repositories/prisma-event.repository';
import { IEventService } from './interface/event-service.interface';
import { EventsService } from './events.service';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      ttl: 3600000,
      max: 100,
    }),
    DatabaseModule,
  ],
  controllers: [EventsController],
  providers: [
    {
      provide: IEventService,
      useClass: EventsService,
    },
    {
      provide: IEventRepository,
      useClass: PrismaEventRepository,
    },
  ],
})
export class EventsModule {}
