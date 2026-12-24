# Setup Local, Variáveis de Ambiente e Ferramentas

Guia completo para rodar o **Drop.QI** localmente, configurar integrações externas, explorar o Design System no Storybook e validar o contrato OpenAPI.

---

## Rodando localmente (sem chaves)

Sem nenhuma variável de ambiente configurada, o app roda em **modo local**: os drops vêm de fixtures em memória e o gerador devolve curiosidades de exemplo.

```bash
git clone https://github.com/bernardooldz/drop.qi.git
cd drop.qi
npm install
npm run dev          # http://localhost:3000
npm test             # testes unitários (Vitest)
npm run typecheck    # checagem TypeScript (strict)
```

Para simular o cron diário localmente:

```bash
curl http://localhost:3000/api/cron
```

A primeira chamada cria o drop de hoje (`201`); as seguintes respondem `200` com o drop já existente.

---

## Variáveis de ambiente

Em desenvolvimento, copie [`.env.example`](../.env.example) para `.env.local` e preencha apenas o que precisar. Na Vercel, configure em **Settings → Environment Variables**.

| Variável | Obrigatória em produção | Para que serve |
| --- | :---: | --- |
| `UPSTASH_REDIS_REST_URL` | sim | Endereço REST do banco Upstash Redis |
| `UPSTASH_REDIS_REST_TOKEN` | sim | Token REST do banco Upstash Redis |
| `GEMINI_API_KEY` | sim | Chave da API do Google Gemini (Google AI Studio) |
| `CRON_SECRET` | sim | Segredo enviado pela Vercel no header `Authorization` do cron |
| `GEMINI_MODEL` | não | Sobrescreve o modelo (padrão: `gemini-3.5-flash-lite`) |
| `REDIS_KEY_PREFIX` | não | Prefixo opcional nas chaves do Redis (ex.: `dev` gera `dev:daily_drop_YYYY-MM-DD`) para isolar ambientes no mesmo banco |
| `SITE_URL` | não | Domínio próprio (ex.: `https://drop-qi.vercel.app`) para canonical, sitemap e Open Graph |
| `CRON_HEARTBEAT_URL` | não | URL de ping do [Healthchecks.io](https://healthchecks.io) (ou compatível) para monitorar o `/api/cron` diário |

Em produção, faltar qualquer variável obrigatória faz o app falhar com erro claro em vez de exibir dados de exemplo.

> `DROPQI_USE_FIXTURES=1` libera os dados de exemplo em um `next build` sem chaves (build local ou CI). **Nunca configure essa variável na Vercel.**

### Criando as contas

1. **Upstash Redis:** crie um banco gratuito em [console.upstash.com](https://console.upstash.com) e copie `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN` na aba *REST API*.
2. **Google Gemini:** gere uma chave em [aistudio.google.com/apikey](https://aistudio.google.com/apikey) para `GEMINI_API_KEY`.
3. **CRON_SECRET:** gere um segredo aleatório longo, por exemplo com `openssl rand -hex 32`.
4. **Healthchecks.io (opcional):** crie um check diário para as 06:00 BRT e copie a URL de ping para `CRON_HEARTBEAT_URL`.

---

## Storybook (Design System)

O design system neobrutalista é documentado localmente com `@storybook/nextjs-vite` (apenas em `devDependencies`, sem impacto no bundle de produção do Next.js):

```bash
npm run storybook        # http://localhost:6006
npm run build-storybook  # gera build estático em storybook-static/
```

Inclui stories de:
- **`DropCard`:** 5 categorias (`science`, `history`, `nature`, `pop`, `tech`), Especial de Natal, Especial de Ano Novo, variante modal e palcos sazonais completos com mascotes e efeitos.
- **`CalendarGrid`:** todos os estados de dia (`current`, `seen`, `missed`, `archive`, `future`, `empty`) + tiles festivos de Natal e Ano Novo.
- **`MascotSlot`:** ciclo de poses (`idle`, `idea`, `action`), celebração, mascotes de categoria, sazonais e placeholder.
- **Botões:** `SaveButton`, `ShareButton` e classes utilitárias `.btn-brutal` / `.btn-brutal-sm`.
- **`SiteFooter`:** rodapé global com efeito glass e links de navegação.

<p align="center">
  <img src="./images/screenshots/storybook-preview.jpg" alt="Storybook local documentando o design system do Drop.QI" width="100%" />
</p>

---

## Contrato OpenAPI 3.1

O contrato formal do endpoint `GET /api/cron` está em [`docs/openapi.yaml`](./openapi.yaml). Por segurança, nenhuma interface Swagger UI é exposta em produção.

Para visualizar ou validar o arquivo localmente (sem instalar dependências no projeto):

```bash
npx @redocly/cli preview-docs docs/openapi.yaml   # preview interativo local
npx @redocly/cli lint docs/openapi.yaml           # valida especificação OpenAPI 3.1
```
