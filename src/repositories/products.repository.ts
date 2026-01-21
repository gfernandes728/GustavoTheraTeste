import { Injectable } from '@nestjs/common';

import { Product } from '../models/product.model';

@Injectable()
export class ProductsRepository {
  private products: Product[] = [];
  private currentId = 1;

  create(data: Omit<Product, 'id'>): Product {
    const product = new Product(
      this.currentId++,
      data.nome,
      data.categoria,
      data.descricao,
      data.preco,
      data.quantidade_estoque
    );
    this.products.push(product);
    return product;
  }

  findAll(): Product[] {
    return this.products;
  }

  findById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  update(id: number, data: Partial<Product>): Product | undefined {
    const product = this.findById(id);
    if (!product) return;

    Object.assign(product, data);
    return product;
  }

  remove(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}
