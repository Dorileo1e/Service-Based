import { EntitySchema } from 'typeorm';
import { Pedido } from '../domain/pedido';

// Schema próprio deste serviço dentro do banco compartilhado.
export const PedidoSchema = new EntitySchema<Pedido>({
  name: 'Pedido',
  schema: 'pedidos',
  tableName: 'pedidos',
  columns: {
    id: { type: Number, primary: true, generated: true },
    produto: { type: String },
    quantidade: { type: Number },
    total: { type: Number },
  },
});
