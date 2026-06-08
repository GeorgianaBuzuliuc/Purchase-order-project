import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { PurchaseOrderModule } from './purchase_order/purchase_order.module';
import { User } from './users/users.entity';
import { Order } from './purchase_order/purchase_entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'B2euT1st!ach?e',
      database: 'po_management',
      entities:[User, Order],
      synchronize:true,
    }),
    UsersModule,
    PurchaseOrderModule
  ],
})
export class AppModule {}
