import express from 'express';
import { DataSource } from 'typeorm';
import { ServicoPedidos } from './application/pedidos';
import { criarRotas } from './http/rotas';
import { ClienteCatalogoHttp } from './infrastructure/catalogo-http';
import { RepositorioTypeOrmPedidos } from './infrastructure/repositorios';
import { PedidoSchema } from './infrastructure/typeorm';

const db = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [PedidoSchema],
  synchronize: true,
});

async function iniciar(): Promise<void> {
  await db.initialize();

  const repositorioPedidos = new RepositorioTypeOrmPedidos(
    db.getRepository(PedidoSchema),
  );
  const catalogo = new ClienteCatalogoHttp(
    process.env.CATALOGO_URL ?? 'http://catalogo:3000',
  );

  const app = express();
  app.use(express.json());
  app.use(criarRotas(new ServicoPedidos(repositorioPedidos, catalogo)));

  app.listen(3000, () => console.log('serviço de pedidos na porta 3000'));
}

iniciar();
