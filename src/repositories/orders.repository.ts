import { Injectable } from '@nestjs/common';

import { Order } from '../models/order.model';

@Injectable()
export class OrdersRepository {
  private orders: Order[] = [];
  private currentId = 1;

  create(order: Omit<Order, 'id'>): Order {
    const newOrder = new Order(
      this.currentId++,
      order.produtos,
      order.total_pedido,
      order.status
    );
    this.orders.push(newOrder);
    return newOrder;
  }

  findAll(): Order[] {
    return this.orders;
  }
}
