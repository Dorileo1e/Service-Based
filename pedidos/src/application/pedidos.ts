import { Pedido } from '../domain/pedido';
import {
  ClienteCatalogo,
  DadosInvalidosError,
  RepositorioPedidos,
} from './portas';

export class ServicoPedidos {
  constructor(
    private readonly pedidos: RepositorioPedidos,
    private readonly catalogo: ClienteCatalogo,
  ) {}

  async criar(produtoId: number, quantidade: number): Promise<Pedido | null> {
    if (!Number.isInteger(produtoId) || produtoId <= 0 ||
        !Number.isInteger(quantidade) || quantidade <= 0) {
      throw new DadosInvalidosError('dados inválidos');
    }

    const produto = await this.catalogo.buscarProduto(produtoId);
    if (!produto) {
      return null;
    }

    return this.pedidos.criar({
      produto: produto.nome,
      quantidade,
      total: produto.preco * quantidade,
    });
  }

  listar(): Promise<Pedido[]> {
    return this.pedidos.listar();
  }

  buscarPorId(id: number): Promise<Pedido | null> {
    if (!Number.isInteger(id) || id <= 0) {
      return Promise.resolve(null);
    }
    return this.pedidos.buscarPorId(id);
  }
}
