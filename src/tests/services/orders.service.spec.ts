import { 
    Test, 
    TestingModule 
} from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrdersService } from '../../services/orders.service';
import { Order } from '../../enitities/order.entity';
import { Product } from '../../enitities/product.entity';
import { OrderItem } from '../../enitities/order-item.entity';
import { OrderStatus } from '../../common/enums/order-status.enum';
import { CreateOrderDto } from '../../dtos/create-order.dto';

describe('OrdersService', () => {
  let service: OrdersService;
  let orderRepo: jest.Mocked<Repository<Order>>;
  let productRepo: jest.Mocked<Repository<Product>>;
  let orderItemRepo: jest.Mocked<Repository<OrderItem>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: getRepositoryToken(Order),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn()
          }
        },
        {
          provide: getRepositoryToken(Product),
          useValue: {
            findOneBy: jest.fn(),
            save: jest.fn()
          }
        },
        {
          provide: getRepositoryToken(OrderItem),
          useValue: {
            create: jest.fn(),
            count: jest.fn()
          }
        }
      ]
    }).compile();

    service = module.get<OrdersService>(OrdersService);
    orderRepo = module.get(getRepositoryToken(Order));
    productRepo = module.get(getRepositoryToken(Product));
    orderItemRepo = module.get(getRepositoryToken(OrderItem));
  });

  it('deve criar um pedido com sucesso', async () => {
    const product: Product = {
      id: 1,
      nome: 'Produto A',
      preco: 10,
      quantidade_estoque: 5,
    } as Product;

    productRepo.findOneBy.mockResolvedValue(product);
    productRepo.save.mockResolvedValue(product);

    const orderItem = { quantidade: 2 } as OrderItem;
    orderItemRepo.create.mockReturnValue(orderItem);

    const order = {
      id: 1,
      status: OrderStatus.CONCLUIDO,
      total_pedido: 20,
      produtos: [orderItem]
    } as Order;

    orderRepo.create.mockReturnValue(order);
    orderRepo.save.mockResolvedValue(order);

    const dto: CreateOrderDto = {
      produtos: [{ productId: 1, quantidade: 2 }]
    } as CreateOrderDto;

    const result = await service.create(dto);

    expect(productRepo.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(productRepo.save).toHaveBeenCalled();
    expect(orderItemRepo.create).toHaveBeenCalled();
    expect(orderRepo.create).toHaveBeenCalledWith({
      produtos: [orderItem],
      total_pedido: 20,
      status: OrderStatus.CONCLUIDO
    });
    expect(result).toEqual(order);
  });

  it('deve lançar erro se o produto não existir', async () => {
    productRepo.findOneBy.mockResolvedValue(null);

    const dto: CreateOrderDto = {
      produtos: [{ productId: 99, quantidade: 1 }]
    } as CreateOrderDto;

    await expect(service.create(dto)).rejects.toThrow(
      new BadRequestException('Produto 99 não encontrado')
    );
  });

  it('deve lançar erro se estoque for insuficiente', async () => {
    const product: Product = {
      id: 1,
      nome: 'Produto A',
      preco: 10,
      quantidade_estoque: 1
    } as Product;

    productRepo.findOneBy.mockResolvedValue(product);

    const dto: CreateOrderDto = {
      produtos: [{ productId: 1, quantidade: 2 }]
    } as CreateOrderDto;

    await expect(service.create(dto)).rejects.toThrow(
      new BadRequestException('Estoque insuficiente para Produto A')
    );
  });

  it('deve retornar todos os pedidos', async () => {
    const orders = [{ id: 1 }, { id: 2 }] as Order[];
    orderRepo.find.mockResolvedValue(orders);

    const result = await service.findAll();

    expect(orderRepo.find).toHaveBeenCalled();
    expect(result).toEqual(orders);
  });

  it('deve retornar true se existir pedido para o produto', async () => {
    orderItemRepo.count.mockResolvedValue(1);
    const exists = await service.existsByProductId(1);

    expect(orderItemRepo.count).toHaveBeenCalledWith({
      where: { product: { id: 1 } }
    });

    expect(exists).toBe(true);
  });

  it('deve retornar false se não existir pedido para o produto', async () => {
    orderItemRepo.count.mockResolvedValue(0);
    const exists = await service.existsByProductId(1);
    expect(exists).toBe(false);
  });
});
