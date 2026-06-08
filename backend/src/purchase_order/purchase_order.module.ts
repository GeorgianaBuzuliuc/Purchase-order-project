import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm'
import { PurchaseOrderController } from './purchase_order.controller';
import { PurchaseOrderService } from './purchase_order.service';
import {Order} from './purchase_entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order])],
  controllers: [PurchaseOrderController],
  providers: [PurchaseOrderService],
  exports: [PurchaseOrderService]
})
export class PurchaseOrderModule {}
