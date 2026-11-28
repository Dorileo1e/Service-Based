import { Produto } from '../domain/produto';

export interface RepositorioProdutos {
  listar(): Promise<Produto[]>;
  buscarPorId(id: number): Promise<Produto | null>;
  inserirIniciais(produtos: Produto[]): Promise<void>;
}
