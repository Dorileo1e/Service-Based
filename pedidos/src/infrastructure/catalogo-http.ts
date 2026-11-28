import { ProdutoDoCatalogo } from '../domain/pedido';
import { CatalogoIndisponivelError, ClienteCatalogo } from '../application/portas';

export class ClienteCatalogoHttp implements ClienteCatalogo {
  constructor(private readonly baseUrl: string) {}

  async buscarProduto(id: number): Promise<ProdutoDoCatalogo | null> {
    let resposta: Response;
    try {
      resposta = await fetch(`${this.baseUrl}/produtos/${id}`);
    } catch {
      throw new CatalogoIndisponivelError('catálogo indisponível');
    }
    if (resposta.status === 404) {
      return null;
    }
    if (!resposta.ok) {
      throw new CatalogoIndisponivelError('catálogo indisponível');
    }
    return (await resposta.json()) as ProdutoDoCatalogo;
  }
}
