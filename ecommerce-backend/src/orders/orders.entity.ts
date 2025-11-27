// order.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Index } from 'typeorm';
import { OrderItem } from './order-item.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;


  @Index()
  @Column()
  userId: number;


  @OneToMany(() => OrderItem, item => item.order, {
    cascade: true,
    onDelete: "CASCADE",
  })
  items: OrderItem[];


  @Column({ type: 'float', default: 0 })
  total: number;


  @Index()
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;


}
