import { Controller,Post, Body,Patch, Get, Param } from '@nestjs/common';
import {PurchaseOrderService} from './purchase_order.service'
import {Order} from './purchase_entity'

@Controller('purchase-order')
export class PurchaseOrderController {
    constructor(private readonly purchaseOrderService: PurchaseOrderService){}

    @Post()
    async create(@Body() data: Partial<Order>){
        return this.purchaseOrderService.create(data);
    }

    @Patch(':id/submit')
    async submit(@Param('id') id: number){
        return this.purchaseOrderService.submit(+id);
    }
    @Patch(':id/approve')
    async approve(@Param('id') id: number){
        return this.purchaseOrderService.approve(+id);
    }
    @Patch(':id/reject')
    async reject(@Param('id') id: number){
        return this.purchaseOrderService.reject(+id);
    }

    @Get()
    async findAll(){
        return this.purchaseOrderService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id:number){
        return this.purchaseOrderService.findOne(id);
    }

    @Patch(':id')
    async update(@Param('id') id: string, @Body() data: Partial<Order>) {
        return this.purchaseOrderService.update(+id, data);
    }
}
