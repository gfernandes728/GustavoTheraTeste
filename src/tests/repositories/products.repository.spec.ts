import { ProductsRepository } from '../../repositories/products.repository';
import { Product } from '../../models/product.model';

describe('ProductsRepository', () => {
  let repository: ProductsRepository;

  beforeEach(() => {
    repository = new ProductsRepository();
  });

  describe('create', () => {
    it('deve criar um produto com id incremental', () => {
      const productData = {
        nome: 'Notebook',
        categoria: 'Eletrônicos',
        descricao: 'Notebook gamer',
        preco: 5000,
        quantidade_estoque: 10
      };

      const product = repository.create(productData);

      expect(product).toBeInstanceOf(Product);
      expect(product.id).toBe(1);
      expect(product.nome).toBe('Notebook');
      expect(product.preco).toBe(5000);
      expect(product.quantidade_estoque).toBe(10);
    });

    it('deve incrementar o id a cada novo produto', () => {
      const p1 = repository.create({
        nome: 'Produto 1',
        categoria: 'Cat 1',
        descricao: 'Desc 1',
        preco: 100,
        quantidade_estoque: 5
      });

      const p2 = repository.create({
        nome: 'Produto 2',
        categoria: 'Cat 2',
        descricao: 'Desc 2',
        preco: 200,
        quantidade_estoque: 3
      });

      expect(p1.id).toBe(1);
      expect(p2.id).toBe(2);
    });
  });

  describe('findAll', () => {
    it('deve retornar lista vazia inicialmente', () => {
      expect(repository.findAll()).toEqual([]);
    });

    it('deve retornar todos os produtos criados', () => {
      repository.create({
        nome: 'Produto 1',
        categoria: 'Cat 1',
        descricao: 'Desc 1',
        preco: 100,
        quantidade_estoque: 5
      });

      repository.create({
        nome: 'Produto 2',
        categoria: 'Cat 2',
        descricao: 'Desc 2',
        preco: 200,
        quantidade_estoque: 3
      });

      const products = repository.findAll();

      expect(products.length).toBe(2);
      expect(products[0].id).toBe(1);
      expect(products[1].id).toBe(2);
    });
  });

  describe('findById', () => {
    it('deve retornar o produto quando existir', () => {
      const product = repository.create({
        nome: 'Produto',
        categoria: 'Categoria',
        descricao: 'Descrição',
        preco: 100,
        quantidade_estoque: 5
      });

      const found = repository.findById(product.id);

      expect(found).toBeDefined();
      expect(found?.id).toBe(product.id);
    });

    it('deve retornar undefined quando não existir', () => {
      const found = repository.findById(999);
      expect(found).toBeUndefined();
    });
  });

  describe('update', () => {
    it('deve atualizar um produto existente', () => {
      const product = repository.create({
        nome: 'Produto',
        categoria: 'Categoria',
        descricao: 'Descrição',
        preco: 100,
        quantidade_estoque: 5
      });

      const updated = repository.update(product.id, {
        preco: 150,
        quantidade_estoque: 10
      });

      expect(updated).toBeDefined();
      expect(updated?.preco).toBe(150);
      expect(updated?.quantidade_estoque).toBe(10);
    });

    it('deve retornar undefined ao tentar atualizar produto inexistente', () => {
      const updated = repository.update(999, { preco: 1000 });
      expect(updated).toBeUndefined();
    });
  });

  describe('remove', () => {
    it('deve remover um produto existente', () => {
      const product = repository.create({
        nome: 'Produto',
        categoria: 'Categoria',
        descricao: 'Descrição',
        preco: 100,
        quantidade_estoque: 5
      });

      repository.remove(product.id);

      const products = repository.findAll();
      expect(products.length).toBe(0);
    });

    it('não deve lançar erro ao remover produto inexistente', () => {
      expect(() => repository.remove(999)).not.toThrow();
    });
  });
});
