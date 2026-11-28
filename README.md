# Loja — Arquitetura Service-Based

Dois serviços, cada um dono de uma área inteira do sistema, atrás de um gateway e sobre um banco compartilhado com um schema por serviço.

```
                      ┌─> catalogo (Express) ──> schema "catalogo" ─┐
cliente -> gateway ───┤                                             ├─ Postgres "loja"
          (nginx)     └─> pedidos  (Express) ──> schema "pedidos"  ─┘
                                 └── HTTP ──> catalogo (consulta preço/nome)
```

| Serviço | Área | Entidade | Rotas | Schema |
|---|---|---|---|---|
| `catalogo` | Produtos | `Produto` | `GET /produtos`, `GET /produtos/:id` | `catalogo` |
| `pedidos` | Pedidos | `Pedido` | `POST /pedidos`, `GET /pedidos`, `GET /pedidos/:id` | `pedidos` |
| `gateway` | Entrada única (porta 8088); `/produtos` → catalogo, `/pedidos` → pedidos | — | — | — |
| `db` | Postgres 16 compartilhado; `db/init.sql` cria os schemas | — | — | — |

## Como os critérios são atendidos

- **Cada serviço responsável por uma área inteira:** `catalogo` cuida de tudo de produtos; `pedidos` cuida de tudo de pedidos. Cada um tem suas camadas (`domain`, `application`, `infrastructure`, `http`) e seu próprio Dockerfile.
- **Banco compartilhado, schema por serviço:** um único Postgres (`loja`), com os schemas `catalogo` e `pedidos`. Cada serviço só acessa o próprio schema (`schema:` em cada `EntitySchema`).
- **Gateway na frente:** nginx é a única porta publicada e roteia por caminho.
- **2 serviços:** `catalogo` e `pedidos`.
- **1 entidade por serviço:** `Produto` e `Pedido`.
- **2 ou 3 rotas por serviço:** 2 no catálogo e 3 em pedidos.

`pedidos` não lê a tabela de produtos: para criar um pedido, chama `GET /produtos/:id` no `catalogo` via HTTP (`ClienteCatalogoHttp`). Se o catálogo estiver fora do ar, responde 502.

## Rodar

```bash
docker compose up -d --build
curl localhost:8088/produtos
curl localhost:8088/produtos/2
curl -X POST localhost:8088/pedidos -H 'content-type: application/json' -d '{"produtoId":2,"quantidade":3}'
curl localhost:8088/pedidos
curl localhost:8088/pedidos/1
```

## Limpar

```bash
docker compose down -v
```
