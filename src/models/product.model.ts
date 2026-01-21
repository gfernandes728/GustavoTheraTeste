export class Product {
  constructor(
    public id: number,
    public nome: string,
    public categoria: string,
    public descricao: string,
    public preco: number,
    public quantidade_estoque: number
  ) {}
}
