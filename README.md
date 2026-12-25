# TORQ MOTORS

Este é um projecto de loja online dedicado a motas e equipamento. Os visitantes podem explorar e pesquisar artigos; compradores podem fazer encomendas simuladas; vendedores podem gerir os seus artigos e consultar encomendas.

## Como iniciar

É necessário ter o Node.js 22.12 ou superior. Na pasta principal do projecto, execute:

```bash
npm install
npm run seed
npm run dev
```

Depois, abra <http://localhost:5173>. O comando `npm run seed` cria categorias, artigos e contas de demonstração. A base de dados SQLite é criada automaticamente.

Para gerar a versão de produção, execute `npm run build` e depois `npm start`. A aplicação fica disponível em <http://localhost:3000>.

## Configuração

O ficheiro `.env.example` mostra as variáveis disponíveis. Para usar configurações próprias, copie-o para `.env` e altere os valores:

```text
PORT=3000
JWT_SECRET=uma-chave-secreta-longa
DATABASE_PATH=./server/data/motora.sqlite
```

Não partilhe o valor de `JWT_SECRET` usado fora do ambiente local.

## Contas de demonstração

- Vendedor: `vendedor@motora.test` — `MotoraVendedor2026!`
- Comprador: `comprador@motora.test` — `MotoraComprador2026!`

## O que pode fazer

- Pesquisar artigos, filtrar por categoria e ordenar os resultados.
- Criar conta como comprador ou vendedor e editar o nome no perfil.
- Como vendedor, publicar, editar e remover os seus artigos.
- Como comprador, gerir o cesto e fazer uma encomenda simulada.
- Consultar o histórico de encomendas e, como vendedor, actualizar o estado de expedição.
- Guardar artigos favoritos e consultá-los numa lista própria.
- Carregar fotografias JPEG, PNG ou WebP para o servidor, até 5 MB.
- Explorar o showroom e ver páginas individuais das motas, com especificações e galeria.

O checkout não aceita pagamentos reais.

## Base de dados

O ficheiro SQLite fica em `server/data/motora.sqlite`. O esquema está em `server/db/schema.sql`; os dados de demonstração são criados por `server/db/seed.js`.

```mermaid
erDiagram
    USERS ||--o{ PRODUCTS : vende
    CATEGORIES ||--o{ PRODUCTS : organiza
    USERS ||--o{ ORDERS : faz
    ORDERS ||--o{ SELLER_ORDER_STATUSES : acompanha
    USERS ||--o{ SELLER_ORDER_STATUSES : actualiza
    ORDERS ||--|{ ORDER_ITEMS : inclui
    PRODUCTS ||--o{ ORDER_ITEMS : aparece_em
    USERS ||--o{ FAVORITES : guarda
    PRODUCTS ||--o{ FAVORITES : recebe
```

## API principal

- Autenticação: `POST /api/auth/register`, `POST /api/auth/login`, `GET/PATCH /api/auth/me`.
- Artigos: `GET /api/products`, `GET /api/products/:id`, `GET /api/products/categories`; vendedores usam `GET /api/products/mine`, `POST /api/products`, `POST /api/products/upload` e `PATCH` ou `DELETE /api/products/:id`.
- Encomendas: `POST /api/orders`, `GET /api/orders/mine`, `GET /api/orders/seller` e `PATCH /api/orders/:id/status` (vendedor).
- Favoritos: `GET /api/users/favorites`, `POST/DELETE /api/users/favorites/:id`.
- Estado da API: `GET /api/health`.

As rotas que alteram dados exigem autenticação; as operações de vendedor e comprador também verificam o perfil e a propriedade dos artigos no servidor.

## Decisões técnicas

O frontend usa React Router para as páginas, Context API para a sessão e o cesto e `sessionStorage` para manter o cesto durante a sessão. As chamadas à API passam por `client/src/services/api.js`.

O servidor usa Express e separa rotas, controladores, serviços e repositórios. SQLite guarda os dados; as consultas usam parâmetros e o checkout actualiza a encomenda e o stock numa transacção. As palavras-passe são guardadas com bcrypt, os tokens de sessão usam JWT e o Zod valida os dados recebidos. O endpoint de upload recebe a imagem em Base64 no JSON, valida o formato e a assinatura do ficheiro e guarda JPEG, PNG ou WebP em `public/uploads/products` (máximo 5 MB).

## Ficheiros principais

- `client/` — aplicação e páginas do site.
- `server/` — servidor, API e ligação à base de dados.
- `public/motorcycles.js` — dados e fotografias das motas do showroom.