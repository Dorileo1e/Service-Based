import { Repository } from 'typeorm';
import { Produto } from '../domain/produto';
import { RepositorioProdutos } from '../application/portas';

export class RepositorioTypeOrmProdutos implements RepositorioProdutos {
  constructor(private readonly repo: Repository<Produto>) {}

  listar(): Promise<Produto[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  buscarPorId(id: number): Promise<Produto | null> {
    return this.repo.findOneBy({ id });
  }

  async inserirIniciais(produtos: Produto[]): Promise<void> {
    await this.repo.upsert(produtos, ['id']);
  }
}
