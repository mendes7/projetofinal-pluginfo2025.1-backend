import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { PrismaOrderRepository } from './repositories/orders.repository';
import { DatabaseModule } from 'src/database/database.module';
import { IOrderService } from './interfaces/order-service.interface';
import { IOrderRepository } from './interfaces/order-repository.interface';
import { MailService } from 'src/modules/mail/mail.service';

@Module({
  imports: [DatabaseModule],
  controllers: [OrderController],
  providers: [
    {
      provide: IOrderService,
      useClass: OrderService,
    },
    {
      provide: IOrderRepository,
      useClass: PrismaOrderRepository,
    },
    MailService,
  ],
})
export class OrderModule {}
