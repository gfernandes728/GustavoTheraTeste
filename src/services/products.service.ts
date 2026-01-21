import { 
  Injectable, 
  NotFoundException,
  BadRequestException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from '../enitities/product.entity';
import { OrdersService } from '../services/orders.service';
import { CreateProductDto } from '../dtos/create-product.dto';
import { UpdateProductDto } from '../dtos/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repository: Repository<Product>,
    private readonly ordersService: OrdersService
  ) {}

  create(dto: CreateProductDto) {
    const product = this.repository.create(dto);
    return this.repository.save(product);
  }

  findAll() {
    return this.repository.find();
  }

  async update(id: number, dto: UpdateProductDto) {
    const product = await this.repository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    Object.assign(product, dto);
    return this.repository.save(product);
  }

  async remove(id: number) {
    const product = await this.repository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    const hasOrders = await this.ordersService.existsByProductId(id);
    if (hasOrders) {
      throw new BadRequestException('Não é possível remover o produto pois ele possui pedidos associados');
    }

    return this.repository.remove(product);
  }
}
