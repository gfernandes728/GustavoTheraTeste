import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Product } from '../enitities/product.entity';
import { OrderItem } from '../enitities/order-item.entity';
import { OrdersModule } from './orders.module';
import { ProductsService } from '../services/products.service';
import { ProductsController } from '../controllers/products.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Product, 
      OrderItem
    ]),
    OrdersModule
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService]
})
export class ProductsModule {}
