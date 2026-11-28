import { Repository } from 'typeorm';
import { Pedido } from '../domain/pedido';
import { RepositorioPedidos } from '../application/portas';

export class RepositorioTypeOrmPedidos implements RepositorioPedidos {
  constructor(private readonly repo: Repository<Pedido>) {}

  criar(dados: Omit<Pedido, 'id'>): Promise<Pedido> {
    return this.repo.save(dados);
  }

  listar(): Promise<Pedido[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  buscarPorId(id: number): Promise<Pedido | null> {
    return this.repo.findOneBy({ id });
  }
}
