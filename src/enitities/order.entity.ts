import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn 
} from 'typeorm';

import { OrderStatus } from '../common/enums/order-status.enum';
import { OrderItem } from './order-item.entity';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToMany(() => OrderItem, item => item.order, {
    cascade: true,
    eager: true
  })
  produtos!: OrderItem[];

  @Column('decimal', { precision: 10, scale: 2 })
  total_pedido!: number;

  @Column({
    type: 'varchar',
    default: OrderStatus.PENDENTE
  })
  status!: OrderStatus;
}
