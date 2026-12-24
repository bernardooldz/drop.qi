# Arquitetura e Decisões Técnicas

Este documento detalha como o **Drop.QI** gera, persiste e entrega a curiosidade diária, como funciona o motor de eventos sazonais e quais trade-offs guiaram o projeto.

---

## Fluxo diário de publicação e entrega

<p align="center">
  <img src="./images/architecture-daily-flow.jpg" alt="Fluxo diário de publicação e entrega do Drop.QI" width="100%" />
</p>

1. **Agendamento (`vercel.json`):** todo dia às **09:00 UTC (06:00 BRT)** a Vercel dispara `GET /api/cron`.
2. **Autenticação (`lib/cron-auth.ts`):** valida `Authorization: Bearer <CRON_SECRET>` usando `crypto.timingSafeEqual` (comparação em tempo constante). Em `development` sem `CRON_SECRET`, libera chamadas locais para facilitar testes com `curl`.
3. **Orquestração (`lib/drops/publish.ts`):** verifica se o drop de hoje (`America/Sao_Paulo`) já existe (resposta `200` idempotente). Se não existir, sorteia uma categoria respeitando cooldown de 2 dias e lê os títulos dos últimos 30 dias.
4. **Geração estruturada (`lib/drops/generator.ts`):** solicita a curiosidade ao Google Gemini (`gemini-3.5-flash-lite`) em JSON estruturado, validando título (até 80 caracteres) e conteúdo (até 300 caracteres) com Zod em até 3 tentativas.
5. **Persistência atômica (`lib/drops/store.ts`):** grava em `daily_drop_YYYY-MM-DD` no Upstash Redis com `SET NX`, impedindo sobrescrita em execuções concorrentes.
6. **Cache e observabilidade (`app/api/cron/route.ts`):** invalida a tag `drops` (`revalidateTag("drops")`) para atualizar a página estática imediatamente e envia um ping opcional ao Healthchecks.io (`CRON_HEARTBEAT_URL`).

---

## Motor de Eventos Sazonais

<p align="center">
  <img src="./images/architecture-seasonal-events.jpg" alt="Motor de Eventos Sazonais do Drop.QI" width="100%" />
</p>

- **Janelas recorrentes (`lib/events.ts`):** suporta janelas dentro do mesmo ano (ex.: Natal de `24/12` a `25/12`) e janelas que cruzam a virada de ano (ex.: Ano Novo de `31/12` a `01/01`).
- **Prompt temático:** quando há evento ativo, `promptTopic` e `promptAvoidCliches` substituem o tema da categoria padrão no Gemini, e o drop é salvo com `eventId` no Redis.
- **Override visual retrocompatível:** `resolveDropTheme(drop)` aplica paleta, fita, kicker, dupla de mascotes sazonais, efeitos de tela (`SeasonalEffect` com neve ou fogos), tile festivo com brilho no calendário e Open Graph temático — com fallback seguro para `CATEGORY_THEMES` se o drop não tiver `eventId`.

---

## Decisões técnicas

| Decisão | Motivação |
| --- | --- |
| **Sem contas ou banco de usuários (`localStorage`)** | Cofre, histórico de visitas e streak ficam 100% no dispositivo — privacidade por padrão e custo zero de banco relacional/autenticação. |
| **Idempotência + `SET NX` no Upstash Redis** | Execuções repetidas ou concorrentes do `/api/cron` nunca sobrescrevem o drop do dia (`201` na criação, `200` se já existir). |
| **Cooldown de 2 dias + histórico de 30 títulos** | Impede repetir a mesma categoria em dias seguidos e reduz repetições temáticas enviando os títulos recentes no prompt do Gemini. |
| **ISR com `revalidateTag("drops")` + fallback 24h** | A home e o calendário são servidos do cache do Next.js; o Redis só é consultado quando o cron invalida a tag (meses passados ficam em cache imutável por 30 dias). |
| **Fuso `America/Sao_Paulo` em servidor e cliente** | Evita virada prematura à meia-noite UTC. Antes das 06:00 BRT, a página inicial exibe o drop de ontem. |
| **Segurança na borda e na API** | `crypto.timingSafeEqual` no cron, CSP e headers de segurança em `next.config.ts`, validação Zod na saída da IA e na leitura do Redis, e nenhuma interface Swagger UI exposta em produção. |
| **Modo local com fixtures** | Permite rodar `npm run dev`, testes e `DROPQI_USE_FIXTURES=1 npm run build` sem configurar nenhuma chave externa. |

---

## SEO e compartilhamento

- `robots.txt`, `sitemap.xml` e `manifest.webmanifest` são gerados dinamicamente por `app/robots.ts`, `app/sitemap.ts` e `app/manifest.ts`.
- A imagem Open Graph (`app/opengraph-image.tsx`) renderiza o drop atual em um card neobrutalista e é revalidada junto com a página.
- A home publica dados estruturados (`WebSite` + `Article`); `/landingpage` é 100% estática (zero leitura no Redis) e indexada no `sitemap.xml`; o Cofre usa `noindex` por conter apenas dados locais do navegador.
- A fonte Space Grotesk usada na geração da imagem OG está em `assets/fonts/` (licença OFL em [`assets/fonts/OFL.txt`](../assets/fonts/OFL.txt)).

---

## Estrutura do projeto

```text
app/                 páginas, layout, Open Graph, SEO e /api/cron
components/          UI neobrutalista (DropCard, DropStage, CalendarGrid, MascotSlot, Cofre)
docs/                arquitetura, guia de setup, contrato OpenAPI 3.1 e imagens
lib/                 datas (America/Sao_Paulo), eventos sazonais, auth/heartbeat, store/gerador Gemini
stories/             stories do Storybook para o design system
.storybook/          configuração local do Storybook (@storybook/nextjs-vite)
public/              logos oficiais e sprites dos mascotes por pose
types/               tipos compartilhados (DailyDrop, DropCategory)
```
