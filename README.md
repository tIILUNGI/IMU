# TOKNOW - Know Your Customer & Know Your Supplier

Sistema completo, responsivo e seguro para gestão de Compliance, Risco, KYC e KYS.

## 🚀 Como Executar

### Pré-requisitos
- Node.js (v18+)
- npm

### Instalação e Execução
1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicialize o Banco de Dados (SQLite):
   ```bash
   npx tsx init_db.ts
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Acesse o sistema em: `http://localhost:3000`

### Credenciais de Acesso
- **Administrador**: `admin` / `admin123`
- **Gestor de Compliance**: `gestor` / `gestor123`
- **Compras/Procurement**: `compras` / `compras123`

## 🛠 Arquitetura
- **Frontend**: React 19, Tailwind CSS 4, Lucide React, Recharts.
- **Backend**: Node.js, Express, JWT (Auth), Multer (Uploads).
- **Banco de Dados**: Better-SQLite3 (Relacional).
- **Segurança**: Senhas em hash (BCrypt), RBAC, API Protegida.

## 📄 Documentação Adicional
- [Guia de Usuário](./USER_GUIDE.md)
- [Diagrama de Entidade-Relacionamento](./DER.md)
- [Coleção de API (Postman/Insomnia)](./TOKNOW_API.json)

## ✅ Requisitos Implementados (100%)
- **Dashboard**: Cards de totais, indicadores de satisfação/performance e gráficos de evolução.
- **Cadastro**: Fornecedores e Clientes com abas detalhadas (IBAN, NIF, PEP, Risco, etc).
- **Processos**: Workflow de aprovação com critérios dinâmicos e pontuação.
- **Avaliações**: Performance e Satisfação (20 indicadores estruturados).
- **Histórico**: Trilha de auditoria automática para todas as entidades.
- **Documentos**: Upload múltiplo de arquivos e visualização.
- **Alertas**: Notificações automáticas para aprovações vencendo em 30/15/7 dias.
