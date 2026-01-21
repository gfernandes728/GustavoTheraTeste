import { 
    Test, 
    TestingModule 
} from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProductsService } from '../../services/products.service';
import { ProductsController } from '../../controllers/products.controller';
import { OrdersService } from '../../services/orders.service';
import { Product } from '../../enitities/product.entity';
import { OrderItem } from '../../enitities/order-item.entity';

describe('ProductsModule (unit)', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        ProductsService,
        {
          provide: OrdersService,
          useValue: {
            existsByProductId: jest.fn()
          }
        },
        {
          provide: getRepositoryToken(Product),
          useValue: {
            find: jest.fn(),
            findOneBy: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            remove: jest.fn()
          }
        },
        {
          provide: getRepositoryToken(OrderItem),
          useValue: {}
        }
      ]
    }).compile();
  });

  it('deve compilar o módulo de teste', () => {
    expect(module).toBeDefined();
  });

  it('deve resolver ProductsService', () => {
    const service = module.get<ProductsService>(ProductsService);
    expect(service).toBeInstanceOf(ProductsService);
  });

  it('deve resolver ProductsController', () => {
    const controller = module.get<ProductsController>(ProductsController);
    expect(controller).toBeInstanceOf(ProductsController);
  });

  it('deve resolver OrdersService como dependência', () => {
    const ordersService = module.get<OrdersService>(OrdersService);
    expect(ordersService.existsByProductId).toBeDefined();
  });

  it('deve resolver repository de Product', () => {
    const repo = module.get<Repository<Product>>(getRepositoryToken(Product));
    expect(repo).toBeDefined();
  });
});
