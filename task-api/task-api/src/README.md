# task-api

API RESTful para gerenciamento de tarefas (task-api). Node.js + Express + MongoDB + JWT.

## Features
- CRUD de Tasks
- Autenticação JWT
- Validações com Joi
- Testes com Jest + Supertest
- Documentação com Swagger (OpenAPI)

## Requisitos
- Node.js >= 16
- MongoDB (local ou Atlas)

## Instalação
```bash
git clone <seu-repo-url>
cd task-api
npm install
cp .env.example .env
# edite .env com MONGO_URI e JWT_SECRET
