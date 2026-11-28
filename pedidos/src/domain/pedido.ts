export interface Pedido {
  id: number;
  produto: string;
  quantidade: number;
  total: number;
}

// Visão mínima de um produto, recebida do serviço de catálogo.
export interface ProdutoDoCatalogo {
  id: number;
  nome: string;
  preco: number;
}
