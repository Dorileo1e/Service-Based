import express, { Request, Response, Router } from 'express';
import { ServicoCatalogo } from '../application/catalogo';

export function criarRotas(catalogo: ServicoCatalogo): Router {
  const router = express.Router();

  // Rota 1
  router.get('/produtos', async (_req: Request, res: Response) => {
    res.json(await catalogo.listar());
  });

  // Rota 2
  router.get('/produtos/:id', async (req: Request, res: Response) => {
    const produto = await catalogo.buscarPorId(Number(req.params.id));
    if (!produto) {
      res.status(404).json({ erro: 'produto não encontrado' });
      return;
    }
    res.json(produto);
  });

  return router;
}
