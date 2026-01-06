# API Express

Uma API desenvolvida com Node.js, Express e TypeScript para gestão de pedidos, produtos, projetos e integrações.

## 🚀 Tecnologias

- **Linguagem:** TypeScript
- **Framework:** Express.js
- **Banco de Dados:** MySQL via Knex.js
- **Documentação:** Swagger (OpenAPI 3.0)
- **Armazenamento:** AWS S3
- **Autenticação:** JWT & Firebase Admin
- **Outros:** Zod (Validação), Axios, ExcelJS

## 📁 Estrutura do Projeto

- `src/controllers`: Lógica de controle das rotas.
- `src/services`: Regras de negócio da aplicação.
- `src/repositories`: Camada de acesso ao banco de dados.
- `src/router`: Definição das rotas da API.
- `src/midlewares`: Filtros e tratamentos intermediários (Auth, Erros, Uploads).
- `src/entities` & `src/dto`: Modelagem de dados e objetos de transferência.
- `src/gateway`: Integrações externas.

## ⚙️ Pré-requisitos

- Node.js (v16+)
- npm ou yarn
- Docker (opcional, para Redis/DB)

## 🛠️ Instalação e Uso

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Tiago-Rocha09/api-express.git
   cd api-express
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto baseado no `.env.example` (se disponível) ou configure as chaves necessárias (DB, AWS, Firebase, Port).

4. **Desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Produção:**
   ```bash
   npm run build
   npm start
   ```

## 📖 Documentação (Swagger)

A documentação interativa da API pode ser acessada em:
`http://localhost:3330/docs` (ou na porta configurada).

## ☁️ Depreciação / Atualização (Servidor)

1. Conectar via SSH.
2. `cd api-exxponencial/api/`
3. `sudo git pull origin main`
4. `sudo npm i` (se necessário)
5. `sudo forever restart api-exxponencial`