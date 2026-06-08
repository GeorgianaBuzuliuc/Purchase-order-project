import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order} from './purchase_entity';
@Injectable()
export class PurchaseOrderService {
    constructor(
        @InjectRepository(Order)
        private orderRepository: Repository<Order>,
    ){}

    async create(data: Partial<Order>): Promise<Order> {
        const order = this.orderRepository.create(data);
        order.status = 'Draft';
        return await this.orderRepository.save(order)
    }

    async submit(id: number): Promise<Order>{
        const order = await this.orderRepository.findOneBy({id});

        if (!order) throw new NotFoundException('The purchase order is not found');
        
        if (order.amount < 100){
            order.status = order.category === 'IT equipment'
            ? 'Pending IT'
            : 'Pending finance';
        }
        else{
            order.status = 'Pending manager';
        }

        return await this.orderRepository.save(order);
    }

    async approve(id: number):Promise<Order>{
        const order = await this.orderRepository.findOneBy({id});

        if (!order) throw new NotFoundException('The purchase order is not found');
        
        if (order.status === 'Pending manager') {
            order.status = order.category === 'IT equipment'
            ? 'Pending IT'
            : 'Pending finance';
        }
        else if(order.status ==='Pending IT'){
            order.status = 'Pending finance';
        }
        else if(order.status ==='Pending finance'){
            order.status = 'Invoiced';
        }

        return await this.orderRepository.save(order);
    }

    async reject(id: number):Promise<Order>{
        const order = await this.orderRepository.findOneBy({id});

         if (!order) throw new NotFoundException('The purchase order is not found');

         order.status = 'Needs rework';
         return await this.orderRepository.save(order);
    }

    async findAll():Promise<Order[]>{
         return await this.orderRepository.find();
    }
    async findOne(id: number):Promise<Order>{
        const order = await this.orderRepository.findOneBy({id});

         if (!order) throw new NotFoundException('The purchase order is not found');

         return order;
    }
    async update(id: number, data: Partial<Order>): Promise<Order> {
        const order = await this.orderRepository.findOneBy({ id });
        if (!order) throw new NotFoundException('Thepurchase order is not found');
        
        if (order.status !== 'Needs rework' && order.status !== 'Draft') {
            throw new Error('The purchase order can only be edited when in draft or needs rework status');
        }
        
        Object.assign(order, data);
        return await this.orderRepository.save(order);
    }
}
