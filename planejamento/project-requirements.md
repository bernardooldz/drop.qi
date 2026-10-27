# Drop.QI - App Requirements & Architecture

## Visão Geral
Drop.QI ("1% Mais Inteligente Todo Dia") é um web app gamificado e focado em micro-learning. O sistema gera e exibe exatamente uma curiosidade aleatória por dia usando IA. Não há autenticação de usuários; a retenção é baseada em hábitos e salvamento local.

## Tech Stack
- Framework: Next.js 15 (App Router)
- Estilização: Tailwind CSS
- Ícones: Lucide React
- Deploy e Automação: Vercel + Vercel Cron Jobs
- Banco de Dados: Upstash Redis (Key-Value)
- IA: Google Gemini API
- Gerenciamento de Estado Local: Zustand (persisted) ou hook customizado de `localStorage`

## Core Features & Fluxo
1. **Automação Diária (Cron Job):**
   - Uma API Route (`/api/cron`) protegida que roda diariamente às 8h da manhã.
   - Ela faz uma requisição à API do Google Gemini pedindo uma curiosidade no formato JSON.
   - O payload retornado é salvo no Upstash Redis sob a chave `daily_drop_<YYYY-MM-DD>`.

2. **Consumo e Cache (Otimização de Custos):**
   - A página inicial (`page.tsx`) busca a curiosidade do dia no Upstash Redis.
   - **Crucial:** O Next.js deve usar cache ISR (Incremental Static Regeneration) com revalidação de 24h (`revalidate: 86400`) ou cache forçado para evitar bater no banco de dados a cada acesso. Custo de DB deve ser quase zero.

3. **Favoritos (Client-Side):**
   - Um botão de "Estrela" na curiosidade. Ao clicar, o objeto JSON da curiosidade é salvo localmente no dispositivo do usuário (`localStorage`).
   - Uma página ou modal de "Cofre" lista tudo o que foi salvo.

4. **Calendário de Histórico:**
   - Um grid na parte inferior da tela inicial (estilo Wordle/Conexo) mostrando os dias do mês atual.
   - Dias com curiosidades passadas são coloridos conforme a categoria. Dias futuros são bloqueados (cinza).