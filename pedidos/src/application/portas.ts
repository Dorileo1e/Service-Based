import { Pedido, ProdutoDoCatalogo } from '../domain/pedido';

export interface RepositorioPedidos {
  criar(dados: Omit<Pedido, 'id'>): Promise<Pedido>;
  listar(): Promise<Pedido[]>;
  buscarPorId(id: number): Promise<Pedido | null>;
}

// Porta para falar com o serviço de catálogo (não acessa o schema dele).
export interface ClienteCatalogo {
  buscarProduto(id: number): Promise<ProdutoDoCatalogo | null>;
}

export class DadosInvalidosError extends Error {}
export class CatalogoIndisponivelError extends Error {}
