import { EntitySchema } from 'typeorm';
import { Produto } from '../domain/produto';

// Schema próprio deste serviço dentro do banco compartilhado.
export const ProdutoSchema = new EntitySchema<Produto>({
  name: 'Produto',
  schema: 'catalogo',
  tableName: 'produtos',
  columns: {
    id: { type: Number, primary: true },
    nome: { type: String },
    preco: { type: Number },
  },
});
