import { 
    Test, 
    TestingModule 
} from '@nestjs/testing';
import {
  NotFoundException,
  BadRequestException
} from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProductsService } from '../../services/products.service';
import { Product } from '../../enitities/product.entity';
import { OrdersService } from '../../services/orders.service';
import { CreateProductDto } from '../../dtos/create-product.dto';
import { UpdateProductDto } from '../../dtos/update-product.dto';

describe('ProductsService', () => {
  let service: ProductsService;
  let repository: jest.Mocked<Repository<Product>>;
  let ordersService: jest.Mocked<OrdersService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOneBy: jest.fn(),
            remove: jest.fn()
          }
        },
        {
          provide: OrdersService,
          useValue: {
            existsByProductId: jest.fn()
          }
        }
      ]
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repository = module.get(getRepositoryToken(Product));
    ordersService = module.get(OrdersService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('deve criar um produto', async () => {
    const dto: CreateProductDto = {
      nome: 'Produto A',
      categoria: 'Categoria',
      descricao: 'Descrição',
      preco: 10,
      quantidade_estoque: 5
    };

    const product = dto as Product;

    repository.create.mockReturnValue(product);
    repository.save.mockResolvedValue(product);

    const result = await service.create(dto);

    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(repository.save).toHaveBeenCalledWith(product);
    expect(result).toEqual(product);
  });

  it('deve retornar todos os produtos', async () => {
    const products = [{ id: 1 }, { id: 2 }] as Product[];
    repository.find.mockResolvedValue(products);

    const result = await service.findAll();

    expect(repository.find).toHaveBeenCalled();
    expect(result).toEqual(products);
  });

  it('deve atualizar um produto existente', async () => {
    const product = { id: 1, nome: 'Produto A' } as Product;
    const dto: UpdateProductDto = { nome: 'Produto Atualizado' };

    repository.findOneBy.mockResolvedValue(product);
    repository.save.mockResolvedValue({
      ...product,
      ...dto
    });

    const result = await service.update(1, dto);

    expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(repository.save).toHaveBeenCalledWith({
      ...product,
      ...dto
    });
    expect(result.nome).toBe('Produto Atualizado');
  });

  it('deve lançar erro ao atualizar produto inexistente', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(
      service.update(1, { nome: 'X' })
    ).rejects.toThrow(NotFoundException);
  });

  it('deve remover um produto sem pedidos associados', async () => {
    const product = { id: 1 } as Product;

    repository.findOneBy.mockResolvedValue(product);
    ordersService.existsByProductId.mockResolvedValue(false);
    repository.remove.mockResolvedValue(product);

    const result = await service.remove(1);

    expect(ordersService.existsByProductId).toHaveBeenCalledWith(1);
    expect(repository.remove).toHaveBeenCalledWith(product);
    expect(result).toEqual(product);
  });

  it('deve lançar erro ao remover produto inexistente', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.remove(1)).rejects.toThrow(NotFoundException);
  });

  it('deve lançar erro ao remover produto com pedidos associados', async () => {
    const product = { id: 1 } as Product;

    repository.findOneBy.mockResolvedValue(product);
    ordersService.existsByProductId.mockResolvedValue(true);

    await expect(service.remove(1)).rejects.toThrow(
      BadRequestException
    );
  });
});
