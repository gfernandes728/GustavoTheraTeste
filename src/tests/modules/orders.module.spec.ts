import { 
    Test, 
    TestingModule 
} from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrdersModule } from '../../modules/orders.module';
import { OrdersService } from '../../services/orders.service';
import { OrdersController } from '../../controllers/orders.controller';
import { Order } from '../../enitities/order.entity';
import { OrderItem } from '../../enitities/order-item.entity';
import { Product } from '../../enitities/product.entity';

describe('OrdersModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [OrdersModule]
    })
      .overrideProvider(getRepositoryToken(Order))
      .useValue({})
      .overrideProvider(getRepositoryToken(OrderItem))
      .useValue({})
      .overrideProvider(getRepositoryToken(Product))
      .useValue({})
      .compile();
  });

  it('deve compilar o módulo corretamente', () => {
    expect(module).toBeDefined();
  });

  it('deve disponibilizar OrdersService', () => {
    const service = module.get<OrdersService>(OrdersService);
    expect(service).toBeInstanceOf(OrdersService);
  });

  it('deve disponibilizar OrdersController', () => {
    const controller = module.get<OrdersController>(OrdersController);
    expect(controller).toBeInstanceOf(OrdersController);
  });

  it('deve disponibilizar repository de Order', () => {
    const repo = module.get<Repository<Order>>(getRepositoryToken(Order));
    expect(repo).toBeDefined();
  });

  it('deve disponibilizar repository de OrderItem', () => {
    const repo = module.get<Repository<OrderItem>>(getRepositoryToken(OrderItem));
    expect(repo).toBeDefined();
  });

  it('deve disponibilizar repository de Product', () => {
    const repo = module.get<Repository<Product>>(getRepositoryToken(Product));
    expect(repo).toBeDefined();
  });
});
