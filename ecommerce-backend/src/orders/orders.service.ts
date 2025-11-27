import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './orders.entity';
import { OrderItem } from './order-item.entity';
import { CreateOrderItemDto } from './order-item.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private readonly itemRepo: Repository<OrderItem>,
  ) {}

  
   async createOrder(userId: number, items: CreateOrderItemDto[]) {
  return await this.orderRepo.manager.transaction(async (manager) => {

    const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

    const order = manager.create(Order, {
      userId,
      total,
    });

    const savedOrder = await manager.save(order);

    const orderItems = items.map(item =>
      manager.create(OrderItem, { ...item, orderId: savedOrder.id }),
    );

    await manager.save(orderItems);

    return { ...savedOrder, items: orderItems };
  });
}


  
  async findAllByUser(userId: number) {
    return await this.orderRepo.find({
      where: { userId },
      relations: ['items'],
      order: { id: 'DESC' },
    });
  }

  
  async findOne(id: number, userId: number) {
    const order = await this.orderRepo.findOne({
      where: { id, userId },
      relations: ['items'],
    });
    if (!order) throw new NotFoundException('Commande introuvable');
    return order;
  }


  async updateOrder(id: number, userId: number, updateData: Partial<Order>) {
    const order = await this.findOne(id, userId);
    Object.assign(order, updateData);
    return await this.orderRepo.save(order);
  }

  
  async deleteOrder(id: number, userId: number) {
    const order = await this.findOne(id, userId);
    return await this.orderRepo.remove(order);
  }
}


