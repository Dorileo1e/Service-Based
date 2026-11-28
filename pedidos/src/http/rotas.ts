import express, { Request, Response, Router } from 'express';
import { ServicoPedidos } from '../application/pedidos';
import { CatalogoIndisponivelError, DadosInvalidosError } from '../application/portas';

export function criarRotas(pedidos: ServicoPedidos): Router {
  const router = express.Router();

  // Rota 1
  router.post('/pedidos', async (req: Request, res: Response) => {
    const corpo: unknown = req.body;
    const dados = typeof corpo === 'object' && corpo !== null
      ? corpo as { produtoId?: unknown; quantidade?: unknown }
      : {};
    const produtoId = typeof dados.produtoId === 'number' ? dados.produtoId : NaN;
    const quantidade = typeof dados.quantidade === 'number' ? dados.quantidade : NaN;

    try {
      const pedido = await pedidos.criar(produtoId, quantidade);
      if (!pedido) {
        res.status(404).json({ erro: 'produto não encontrado' });
        return;
      }
      res.status(201).json(pedido);
    } catch (erro) {
      if (erro instanceof DadosInvalidosError) {
        res.status(400).json({ erro: 'dados inválidos' });
      } else if (erro instanceof CatalogoIndisponivelError) {
        res.status(502).json({ erro: 'serviço de catálogo indisponível' });
      } else {
        res.status(500).json({ erro: 'erro interno' });
      }
    }
  });

  // Rota 2
  router.get('/pedidos', async (_req: Request, res: Response) => {
    res.json(await pedidos.listar());
  });

  // Rota 3
  router.get('/pedidos/:id', async (req: Request, res: Response) => {
    const pedido = await pedidos.buscarPorId(Number(req.params.id));
    if (!pedido) {
      res.status(404).json({ erro: 'pedido não encontrado' });
      return;
    }
    res.json(pedido);
  });

  return router;
}
