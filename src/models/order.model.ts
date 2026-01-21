import { Product } from './product.model';
import { OrderStatus } from '../common/enums/order-status.enum';

export class OrderItem {
  constructor(
    public product: Product,
    public quantidade: number
  ) {}
}

export class Order {
  constructor(
    public id: number,
    public produtos: OrderItem[],
    public total_pedido: number,
    public status: OrderStatus
  ) {}
}
