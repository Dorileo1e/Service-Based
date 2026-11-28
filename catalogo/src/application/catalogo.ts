import { Produto } from '../domain/produto';
import { RepositorioProdutos } from './portas';

export class ServicoCatalogo {
  constructor(private readonly produtos: RepositorioProdutos) {}

  listar(): Promise<Produto[]> {
    return this.produtos.listar();
  }

  buscarPorId(id: number): Promise<Produto | null> {
    if (!Number.isInteger(id) || id <= 0) {
      return Promise.resolve(null);
    }
    return this.produtos.buscarPorId(id);
  }
}
