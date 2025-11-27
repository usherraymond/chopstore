import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Order } from './orders.entity';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  productId: number;

  @Column()
  name: string;

  @Column({ type: 'int', default: 1 })
  qty: number;

  @Column({ type: 'float', default: 0 })
  price: number;

  @ManyToOne(() => Order, order => order.items, { lazy: true })
  order: Promise<Order>;
}

