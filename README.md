# Cadastro de Usuários

Projeto simples para praticar desenvolvimento web com React e Node.js. A aplicação permite cadastrar, listar, editar e excluir usuários.

## Tecnologias

- **Frontend:** React
- **Backend:** Node.js e Express
- **Requisições HTTP:** Fetch API

## Funcionalidades

- Cadastrar usuário com nome, e-mail e senha
- Listar usuários cadastrados
- Editar os dados de um usuário
- Excluir usuário
- Validar campos obrigatórios e formato do e-mail

## Estrutura do projeto

```text
cadastro-usuarios/
├── frontend/   # Aplicação React
└── backend/    # API Node.js com Express
```

## Pré-requisitos

- Node.js e npm instalados
- Git (opcional)

## Como executar

Abra dois terminais na pasta do projeto.

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Use no navegador o endereço informado pelo terminal do frontend. A URL da API deve ser configurada no frontend para apontar para o endereço em que o backend estiver rodando.

> Os comandos podem variar conforme os scripts definidos nos arquivos `package.json` de cada pasta.

## Rotas da API (exemplo)

| Método | Rota | Ação |
|---|---|---|
| `GET` | `/usuarios` | Lista os usuários |
| `POST` | `/usuarios` | Cadastra um usuário |
| `PUT` | `/usuarios/:id` | Atualiza um usuário |
| `DELETE` | `/usuarios/:id` | Exclui um usuário |

## O que pratiquei

- Componentes, formulários e estado no React
- Criação de rotas e tratamento de requisições com Express
- Integração entre frontend e backend
- Validação básica de dados

- ![Tela de cadastro de usuários](./src/assets/Readme.png)
