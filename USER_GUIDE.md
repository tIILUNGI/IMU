# Guia de Usuário - Sistema TOKNOW (Versão Final)

O **TOKNOW** é um sistema completo de compliance para gestão de parceiros, com foco em segurança, rastreabilidade e visualização de dados.

## 1. Acesso ao Sistema
- **URL**: `http://localhost:3000/login`
- **Segurança**: Todas as senhas são criptografadas (BCrypt). O acesso expira após 8 horas.

## 2. Dashboard Interativo
O painel agora suporta:
- **KPIs em Tempo Real**: Fornecedores, Clientes, Processos em Aberto e Taxa de Aprovação.
- **Gráficos Dinâmicos**: Evolução mensal de novos processos e distribuição de status.
- **Filtros de Período**: Visualize dados do mês atual, trimestre ou histórico completo.
- **Indicadores de Qualidade**: Velocímetros visuais para Satisfação (Clientes) e Performance (Fornecedores).

## 3. Cadastro Detalhado (Formulários Polidos)
Os formulários foram atualizados para incluir **100% dos requisitos**:
- **Abas**: Identificação, Localização, Responsável, Classificação, Financeiro/Comercial, Compliance/Risco.
- **Campos Específicos**: IBAN, Município, Sector, Moeda, Limite de Crédito, PEP, Sanções, Riscos (Fraude, Financeiro, Operacional).
- **Documentos**: Upload real de arquivos com armazenamento no servidor e visualização imediata.
- **Auditoria**: Histórico automático de quem alterou o quê e quando.

## 4. Workflows e Processos
- **Pontuação Dinâmica**: Avalie critérios com pesos diferentes. O sistema calcula automaticamente o nível de conformidade (% final).
- **Notificações**: O sistema gera alertas automáticos para processos que expiram em 30, 15 ou 7 dias.

## 5. Questionário de Satisfação (Requisito 6)
O módulo de satisfação agora contém os 20 indicadores obrigatórios divididos em 5 grupos:
- **Atendimento**: Clareza, Tempo, Cordialidade, Disponibilidade, Contacto.
- **Qualidade**: Percebida, Conformidade, Fiabilidade, Adequação.
- **Prazos**: Cumprimento, Rapidez, Resolução, Reclamações.
- **Valor**: Custo-benefício, Transparência, Satisfação Geral.
- **Lealdade**: Continuidade, Recomendação (NPS), Confiança, Imagem.

## 6. Relatórios e Rankings
- **Ranking Automático**: Top 5 fornecedores por performance e clientes por satisfação.
- **Filtros Avançados**: Filtre o histórico de avaliações por tipo (Performance/Satisfação) ou por período específico.
