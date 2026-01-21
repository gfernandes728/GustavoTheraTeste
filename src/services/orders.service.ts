import {
  Injectable,
  BadRequestException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from '../enitities/order.entity';
import { Product } from '../enitities/product.entity';
import { OrderItem } from '../enitities/order-item.entity';
import { OrderStatus } from '../common/enums/order-status.enum';
import { CreateOrderDto } from '../dtos/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>
  ) {}

  async create(dto: CreateOrderDto) {
    let total = 0;
    const items: OrderItem[] = [];

    for (const item of dto.produtos) {
      const product = await this.productRepo.findOneBy({
        id: item.productId
      });

      if (!product) {
        throw new BadRequestException(`Produto ${item.productId} não encontrado`);
      }

      if (product.quantidade_estoque < item.quantidade) {
        throw new BadRequestException(`Estoque insuficiente para ${product.nome}`);
      }

      product.quantidade_estoque -= item.quantidade;
      await this.productRepo.save(product);

      const orderItem = this.orderItemRepo.create({
        product,
        quantidade: item.quantidade
      });

      total += product.preco * item.quantidade;
      items.push(orderItem);
    }

    const order = this.orderRepo.create({
      produtos: items,
      total_pedido: total,
      status: OrderStatus.CONCLUIDO
    });

    return this.orderRepo.save(order);
  }

  findAll() {
    return this.orderRepo.find();
  }

  async existsByProductId(productId: number): Promise<boolean> {
    const count = await this.orderItemRepo.count({
      where: {
        product: { id: productId }
      }
    });

    return count > 0;
  }
}
