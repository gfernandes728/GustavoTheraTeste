import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Product } from './enitities/product.entity';
import { Order } from './enitities/order.entity';
import { OrderItem } from './enitities/order-item.entity';
import { AuthModule } from './modules/auth.module';
import { ProductsModule } from './modules/products.module';
import { OrdersModule } from './modules/orders.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [
        Product, 
        Order, 
        OrderItem
      ],
      synchronize: true
    }),
    AuthModule,
    ProductsModule,
    OrdersModule
  ],
})
export class AppModule {}
