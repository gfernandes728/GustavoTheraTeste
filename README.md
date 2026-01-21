# 📦 Orders API – NestJS

API REST desenvolvida em **NestJS** para gerenciamento de **Pedidos** e **Produtos**, utilizando **TypeORM**, **SQLite**, **Swagger** e **testes unitários com Jest**.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- NestJS
- TypeScript
- TypeORM
- SQLite
- Swagger (OpenAPI)
- Jest
- class-validator / class-transformer

---

## 📂 Estrutura do Projeto

```
src/
├── common/
│   ├── auth/
│   |   ├── jwt-auth.guard.ts
│   |   └── jwt.strategy.ts
│   ├── enums/
│   |   └── order-status.enum.ts
│   ├── middleware/
│   |   └── logger.middleware.ts
|   └── constants.ts
├── controllers/
│   ├── auth.controller.ts
│   ├── orders.controller.ts
│   └── products.controller.ts
├── dtos/
│   ├── create-order.dto.ts
│   ├── create-product.dto.ts
│   └── update-product.dto.ts
├── entities/
│   ├── order-item.entity.ts
│   ├── order.entity.ts
│   └── product.entity.ts
├── models/
│   ├── order.model.ts
│   └── product.model.ts
├── modules/
│   ├── auth.module.ts
│   ├── orders.module.ts
│   └── products.module.ts
├── repositories/
│   ├── orders.repository.ts
│   └── products.repository.ts
├── services/
│   ├── auth.service.ts
│   ├── orders.service.ts
│   └── products.service.ts
├── tests/
│   ├── modules/
│   │   ├── auth.module.spec.ts
│   │   ├── orders.module.spec.ts
│   │   └── products.module.spec.ts
│   ├── repositories/
│   │   ├── orders.repository.spec.ts
│   │   └── products.repository.spec.ts
│   ├── services/
│   │   ├── auth.service.spec.ts
│   │   ├── orders.service.spec.ts
│   │   └── products.service.spec.ts
│   └── main.spec.ts
├── app.module.ts
└── main.ts
```

---

## ⚙️ Pré-requisitos

- Node.js 18+
- npm ou yarn

---

## 📥 Instalação

```bash
npm install
```

---

## ▶️ Executando a aplicação

### Desenvolvimento
```bash
npm run start:dev
```

### Produção
```bash
npm run build
npm run start:prod
```

Aplicação disponível em:
```
http://localhost:3000
```

---

## 📖 Documentação da API (Swagger)

```
http://localhost:3000/swagger
```

---

## 🧪 Testes Unitários

```bash
npm run test
npm run test:cov
```

---

## 🗄️ Banco de Dados

- SQLite
- Arquivo: database.sqlite
- synchronize: true (somente desenvolvimento)

---

## 🔐 Middleware e Validações

- Logger Middleware
- ValidationPipe global
  - whitelist: true
  - transform: true

---

## 📌 Funcionalidades

- CRUD de Produtos
- Criação de Pedidos
- Relacionamento Pedido x Itens x Produtos
- Swagger
- Testes unitários

---

## 👨‍💻 Autor

Gustavo Fernandes  
Analista Programador Sênior
