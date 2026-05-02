# 🏛️ Sistema de Agendamento - Evento Beneficente

Este é um sistema monorepo desenvolvido para a Prefeitura, permitindo que a população se cadastre e agende horários para serviços gratuitos como **Exame de Vista** e **Corte de Cabelo**.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js**: Ambiente de execução.
- **Express**: Framework para criação da API.
- **Supabase (PostgreSQL)**: Banco de dados em nuvem para armazenamento dos agendamentos.
- **Dotenv**: Gerenciamento de variáveis de ambiente.
- **CORS**: Habilitação de requisições entre frontend e backend.

### Frontend
- **React**: Biblioteca para construção da interface.
- **Vite**: Ferramenta de build rápida.
- **Axios**: Cliente HTTP para comunicação com a API.
- **Lucide React**: Biblioteca de ícones modernos.
- **Vanilla CSS**: Estilização premium com efeitos de *glassmorphism*.

## 📋 Funcionalidades

1.  **Cadastro de Usuário**: Coleta de nome e CPF.
2.  **Escolha de Serviço**: Seleção entre Exame de Vista ou Corte de Cabelo.
3.  **Agendamento Inteligente**:
    - Horários disponíveis das 08:00 às 19:00.
    - Duração de 1 hora por atendimento.
    - Bloqueio automático de horários já ocupados para o mesmo serviço.
4.  **Interface Responsiva**: Design moderno e limpo focado na usabilidade.

## 🛠️ Como Instalar e Rodar

### Pré-requisitos
- Node.js instalado.
- Conta no Supabase.

### 1. Configuração do Banco de Dados
1.  Crie um projeto no Supabase.
2.  No **SQL Editor**, execute o código contido no arquivo `tables.sql` para criar a tabela `appointments`.

### 2. Configuração do Backend
1.  Acesse a pasta `Backend`:
    ```bash
    cd Backend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Configure o arquivo `.env` com suas chaves do Supabase:
    ```env
    PORT=3002
    SUPABASE_URL=https://seu-projeto.supabase.co
    SUPABASE_KEY=sua-chave-anon-public
    ```
4.  Inicie o servidor:
    ```bash
    npm run dev
    ```

### 3. Configuração do Frontend
1.  Acesse a pasta `Frontend`:
    ```bash
    cd Frontend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Configure o arquivo `.env`:
    ```env
    VITE_API_URL=http://localhost:3002/api
    ```
4.  Inicie a aplicação:
    ```bash
    npm run dev
    ```

## 📂 Estrutura de Pastas
```text
├── Backend/           # Servidor Node.js
├── Frontend/          # Aplicação React
├── tables.sql         # Script de criação do banco de dados
└── README.md          # Documentação do projeto
```

## 📜 Licença
Este projeto foi desenvolvido para fins beneficentes e governamentais.
