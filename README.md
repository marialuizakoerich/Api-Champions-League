# ⚽ Champions League API

API REST desenvolvida com Node.js e TypeScript para gerenciamento de jogadores e clubes da Champions League.

---

## 🎯 Objetivo

Este projeto tem como objetivo praticar e consolidar conceitos de desenvolvimento backend utilizando Node.js e TypeScript, aplicando uma arquitetura em camadas (Controller, Service e Repository).
A aplicação simula uma API de gerenciamento de jogadores e clubes da Champions League, permitindo operações de listagem, criação, atualização e remoção de dados, além de reforçar boas práticas como organização de código, separação de responsabilidades e padronização de respostas HTTP.

---

## 🚀 Tecnologias

- Node.js
- TypeScript
- Express
- Cors
- Chalk
- TSX
- TSUP

---

## 📁 Estrutura do Projeto

```
src/
├── 📁controllers/
├── 📁services/
├── 📁repositories/
├── 📁models/
├── 📁data/
├── 📄routes.ts
├── 📄app.ts
├── 📄server.ts
```

---

## 📌 Funcionalidades

- Listar todos os jogadores
- Buscar jogador por ID
- Criar novo jogador
- Atualizar estatísticas do jogador
- Deletar jogador
- Listar clubes

---

### 🧑 Players

| Método | Rota             | Descrição                |
| ------ | ---------------- | ------------------------ |
| GET    | /api/players     | Lista todos os jogadores |
| GET    | /api/players/:id | Busca jogador por ID     |
| POST   | /api/players     | Cria um novo jogador     |
| PATCH  | /api/players/:id | Atualiza estatísticas    |
| DELETE | /api/players/:id | Remove um jogador        |

---

### 🏟 Clubs

| Método | Rota       | Descrição             |
| ------ | ---------- | --------------------- |
| GET    | /api/clubs | Lista todos os clubes |

## ▶️ Como rodar o projeto

1. Clone o repositório:

```bash
git clone <https://github.com/marialuizakoerich/Api-Champions-League>

# Entre na pasta
cd Api-Champions-League


# Instale as dependências
npm install


# Execute o servidor em modo desenvolvimento:
npm run start:dev

```
