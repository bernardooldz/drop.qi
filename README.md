# Drop.QI

**1% mais inteligente todo dia.** Uma curiosidade por dia, gerada por IA, num visual neobrutalista.

Next.js 15 (App Router) · Tailwind CSS v4 · Google Gemini · Upstash Redis · Vercel Cron

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # testes unitários (Vitest)
npm run typecheck
```

Sem nenhuma variável de ambiente, o app roda em **modo local**: os drops vêm de fatos de exemplo guardados em memória e o "Gemini" devolve fatos prontos. Para simular o cron do dia:

```bash
curl http://localhost:3000/api/cron
```

A primeira chamada cria o drop de hoje (`201`); as seguintes respondem `200` com o drop já existente.

## Variáveis de ambiente

Em desenvolvimento, copie `.env.example` para `.env.local` e preencha as variáveis desejadas. Na Vercel, configure em **Settings → Environment Variables**.

| Variável | Obrigatória em produção | Para que serve |
|---|---|---|
| `UPSTASH_REDIS_REST_URL` | sim | Endereço REST do banco Upstash |
| `UPSTASH_REDIS_REST_TOKEN` | sim | Token REST do banco Upstash |
| `GEMINI_API_KEY` | sim | Chave da API do Gemini (Google AI Studio) |
| `CRON_SECRET` | sim | Segredo que a Vercel envia no header `Authorization` do cron |
| `GEMINI_MODEL` | não | Troca o modelo (padrão: `gemini-3.5-flash-lite`) |
| `REDIS_KEY_PREFIX` | não | Prefixo opcional nas chaves do Redis (ex.: `dev` gera `dev:daily_drop_YYYY-MM-DD`) para isolar dev/preview de produção no mesmo banco |
| `SITE_URL` | não | Domínio próprio (ex.: `https://dropqi.com.br`) para canonical, sitemap e Open Graph. Sem ela, usa o domínio de produção da Vercel |
| `CRON_HEARTBEAT_URL` | não | URL de ping do [Healthchecks.io](https://healthchecks.io) (ou compatível) para monitorar o `/api/cron` diário e avisar falhas ou ausências de execução |

Em produção, faltar qualquer uma das obrigatórias faz o app falhar com erro claro em vez de mostrar dado falso.

`DROPQI_USE_FIXTURES=1` libera os dados de exemplo num `next build` sem chaves (build local ou CI). **Nunca configure essa variável na Vercel.**

### Criando as contas

1. **Upstash Redis:** crie um banco em [console.upstash.com](https://console.upstash.com) (o plano gratuito basta). Na aba *REST API* do banco, copie `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`.
2. **Gemini:** gere uma chave em [aistudio.google.com/apikey](https://aistudio.google.com/apikey) e use como `GEMINI_API_KEY`.
3. **CRON_SECRET:** qualquer texto aleatório longo, por exemplo a saída de `openssl rand -hex 32`.

## Como funciona

- **Cron diário** (`vercel.json`): todo dia às 09:00 UTC (06:00 em Brasília) a Vercel chama `/api/cron`, que:
  1. sorteia uma categoria que não saiu nos últimos 2 dias;
  2. pede a curiosidade ao Gemini (JSON estruturado, com os títulos dos últimos 30 dias para evitar repetição);
  3. valida a resposta (título até 80 e conteúdo até 300 caracteres, com até 3 tentativas);
  4. salva no Redis em `daily_drop_YYYY-MM-DD` sem sobrescrever;
  5. invalida o cache da página para o drop novo aparecer na hora.
- **Página inicial:** é estática. Lê o Redis só quando o cache é invalidado pelo cron (ou a cada 24h, como rede de segurança). Antes das 6h mostra o drop de ontem.
- **Datas:** tudo segue o fuso `America/Sao_Paulo`, no servidor e no navegador.
- **No navegador** (`localStorage`, sem conta de usuário):
  - **Cofre** de favoritos;
  - **visitas**, que alimentam a sequência 🔥 e o calendário: dia visto, perdido, ou anterior à primeira visita.

## SEO e compartilhamento

- `robots.txt`, `sitemap.xml` e `manifest.webmanifest` são gerados por `app/robots.ts`, `app/sitemap.ts` e `app/manifest.ts`.
- A **imagem de compartilhamento** (`app/opengraph-image.tsx`) mostra o drop atual num card neobrutalista e é revalidada junto com a página.
- A página inicial usa a curiosidade do dia como descrição e publica dados estruturados (`WebSite` + `Article`).
- O Cofre fica fora da indexação (`noindex`): o conteúdo dele só existe no navegador de cada pessoa.
- A fonte Space Grotesk da imagem está em `assets/fonts/` (licença OFL, em `assets/fonts/OFL.txt`).

## Estrutura

```
app/                 páginas, layout e /api/cron
components/          UI (card, mascotes, calendário, cabeçalho, Cofre)
lib/dates.ts         datas no fuso de Brasília
lib/drops/           schema, sorteio de categoria, gerador Gemini, store Redis, consultas com cache, publicação
lib/vault.ts         Cofre (localStorage)
lib/visits.ts        registro de visitas (localStorage)
lib/streak.ts        cálculo da sequência
planejamento/        documentos de produto e design
```
