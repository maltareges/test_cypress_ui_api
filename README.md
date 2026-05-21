# test_cypress_ui_api


Projeto de automação de testes E2E Frontend e API utilizando Cypress + JavaScript.

---

## Objetivo

Automatizar fluxos críticos da aplicação ServeRest cobrindo:
- Frontend E2E
- API
- validações funcionais
- integridade básica de contrato
- estabilidade e reuso

---

## Stack

- Cypress
- JavaScript
- Faker
- Mochawesome
- GitHub Actions

---

## Cobertura de testes

### Frontend E2E

#### 1. Login com usuário válido
Valida:
- autenticação
- redirecionamento
- home renderizada

#### 2. Busca de produto
Valida:
- pesquisa funcional
- produto renderizado
- ação disponível

#### 3. Carrinho
Valida:
- adição de produto
- item listado
- total exibido

---

### API Tests

#### 1. Criar usuário
Endpoint:
POST /usuarios

Valida:
- status 201
- mensagem
- _id retornado

---

#### 2. Login
Endpoint:
POST /login

Valida:
- token
- autenticação

---

#### 3. Buscar produtos
Endpoint:
GET /produtos

Valida:
- schema básico
- tipos
- array preenchido

---

## Estrutura

qa-serverest-cypress/
├── .github/
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   ├── support/
│   └── utils/
├── package.json
├── cypress.config.js
└── README.md

---

## Instalação

```bash
npm install