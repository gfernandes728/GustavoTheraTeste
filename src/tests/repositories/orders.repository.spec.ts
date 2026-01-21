import { OrdersRepository } from '../../repositories/orders.repository';
import { OrderStatus } from '../../common/enums/order-status.enum';
import { Order } from '../../models/order.model';

describe('OrdersRepository', () => {
  let repository: OrdersRepository;

  beforeEach(() => {
    repository = new OrdersRepository();
  });

  describe('create', () => {
    it('deve criar um pedido com id incremental', () => {
      const orderData = {
        produtos: [],
        total_pedido: 100,
        status: OrderStatus.CONCLUIDO
      };

      const order = repository.create(orderData);

      expect(order).toBeInstanceOf(Order);
      expect(order.id).toBe(1);
      expect(order.total_pedido).toBe(100);
      expect(order.status).toBe(OrderStatus.CONCLUIDO);
    });

    it('deve incrementar o id a cada novo pedido', () => {
      const order1 = repository.create({
        produtos: [],
        total_pedido: 50,
        status: OrderStatus.CONCLUIDO
      });

      const order2 = repository.create({
        produtos: [],
        total_pedido: 200,
        status: OrderStatus.CONCLUIDO
      });

      expect(order1.id).toBe(1);
      expect(order2.id).toBe(2);
    });
  });

  describe('findAll', () => {
    it('deve retornar uma lista vazia inicialmente', () => {
      const orders = repository.findAll();
      expect(orders).toEqual([]);
    });

    it('deve retornar todos os pedidos criados', () => {
      repository.create({
        produtos: [],
        total_pedido: 100,
        status: OrderStatus.CONCLUIDO
      });

      repository.create({
        produtos: [],
        total_pedido: 200,
        status: OrderStatus.CONCLUIDO
      });

      const orders = repository.findAll();

      expect(orders.length).toBe(2);
      expect(orders[0].id).toBe(1);
      expect(orders[1].id).toBe(2);
    });
  });
});
