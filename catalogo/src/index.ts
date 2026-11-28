import express from 'express';
import { DataSource } from 'typeorm';
import { ServicoCatalogo } from './application/catalogo';
import { criarRotas } from './http/rotas';
import { RepositorioTypeOrmProdutos } from './infrastructure/repositorios';
import { ProdutoSchema } from './infrastructure/typeorm';

const db = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [ProdutoSchema],
  synchronize: true,
});

async function iniciar(): Promise<void> {
  await db.initialize();

  const repositorioProdutos = new RepositorioTypeOrmProdutos(
    db.getRepository(ProdutoSchema),
  );

  await repositorioProdutos.inserirIniciais([
    { id: 1, nome: 'Teclado', preco: 150 },
    { id: 2, nome: 'Mouse', preco: 80 },
    { id: 3, nome: 'Monitor', preco: 900 },
  ]);

  const app = express();
  app.use(express.json());
  app.use(criarRotas(new ServicoCatalogo(repositorioProdutos)));

  app.listen(3000, () => console.log('serviço de catálogo na porta 3000'));
}

iniciar();
