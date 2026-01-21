import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn 
} from 'typeorm';

import { Order } from '../enitities/order.entity';
import { Product } from '../enitities/product.entity';

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Product, { eager: true })
  product!: Product;

  @Column()
  quantidade!: number;

  @ManyToOne(() => Order, order => order.produtos)
  order!: Order;
}
