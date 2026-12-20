<p align="center">
  <img src="./docs/images/banner.jpg" alt="Drop.QI — 1% mais inteligente todo dia" width="100%" />
</p>

<h1 align="center">Drop.QI</h1>

<p align="center">
  <strong>1% mais inteligente todo dia.</strong><br />
  Uma curiosidade por dia, gerada por IA, entregue em um visual neobrutalista com mascotes reativos, calendário de sequência e temas sazonais.
</p>

<p align="center">
  <a href="https://drop-qi.vercel.app"><strong>Acessar em produção →</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Google_Gemini-3.5_Flash_Lite-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini" />
  <img src="https://img.shields.io/badge/Upstash_Redis-REST-00E9A3?style=for-the-badge&logo=upstash&logoColor=000000" alt="Upstash Redis" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-ffde59?style=for-the-badge" alt="Licença MIT" /></a>
</p>

---

## Sobre o projeto

O **Drop.QI** é uma aplicação web de micro-learning construída com **Next.js 15 (App Router)**, **Tailwind CSS v4**, **Google Gemini** e **Upstash Redis**. Todo dia às **06:00 BRT**, um cron automatizado gera uma nova curiosidade validada por schema, persiste no Redis e revalida o cache estático da página — sem exigir login ou banco de usuários.

- **5 categorias rotativas** (Ciência & Espaço, História Bizarra, Natureza & Biologia, Cultura Pop e Tech & Invenções), cada uma com paleta, ícone e dupla de mascotes reativos.
- **Eventos sazonais** (Especial de Natal e Especial de Ano Novo) com prompt temático, mascotes exclusivos, neve/fogos e calendário festivo.
- **Experiência local-first** no navegador (`localStorage`): **Cofre** de favoritos, **sequência (streak)** de visitas e **Calendário** mensal interativo.

---

## Screenshots

| Desktop (Home) | Mobile (Home) |
| :---: | :---: |
| <img src="./docs/images/screenshots/home-desktop.jpg" alt="Drop.QI no desktop" width="100%" /> | <img src="./docs/images/screenshots/home-mobile.jpg" alt="Drop.QI no mobile" width="240" /> |

| Calendário interativo | Especial de Natal | Especial de Ano Novo |
| :---: | :---: | :---: |
| <img src="./docs/images/screenshots/calendar-desktop.jpg" alt="Calendário mensal do Drop.QI" width="100%" /> | <img src="./docs/images/screenshots/seasonal-christmas.jpg" alt="Tema sazonal de Natal" width="100%" /> | <img src="./docs/images/screenshots/seasonal-new-year.jpg" alt="Tema sazonal de Ano Novo" width="100%" /> |

---

## Arquitetura

<p align="center">
  <img src="./docs/images/architecture-daily-flow.jpg" alt="Fluxo diário de publicação e entrega do Drop.QI" width="100%" />
</p>

Veja o fluxo do **Motor de Eventos Sazonais**, a tabela de **decisões técnicas**, SEO/Open Graph e a estrutura de pastas em [**docs/architecture.md**](./docs/architecture.md).

---

## Rodando localmente

Sem variáveis de ambiente, o app funciona em **modo local** com fixtures em memória (sem precisar de chaves externas):

```bash
git clone https://github.com/bernardooldz/drop.qi.git
cd drop.qi
npm install
npm run dev        # app em http://localhost:3000
npm run storybook  # design system em http://localhost:6006
```

Para configurar Upstash Redis, Gemini, variáveis de ambiente ([`.env.example`](./.env.example)), simular o `/api/cron` ou validar o OpenAPI, consulte [**docs/setup.md**](./docs/setup.md).

---

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [`docs/architecture.md`](./docs/architecture.md) | Diagramas de fluxo diário e eventos sazonais, decisões técnicas, SEO e estrutura do projeto |
| [`docs/setup.md`](./docs/setup.md) | Variáveis de ambiente, criação de contas, modo fixtures, Storybook e preview do OpenAPI |
| [`docs/openapi.yaml`](./docs/openapi.yaml) | Contrato formal OpenAPI 3.1 do endpoint `GET /api/cron` |
| [`SECURITY.md`](./SECURITY.md) | Política de segurança e canal privado para reporte de vulnerabilidades |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | Fluxo de branches, padrão de commits e checklist antes do PR |
| [`LICENSE`](./LICENSE) | Licença MIT |

---

## Autor

<table>
  <tr>
    <td>
      <a href="https://github.com/bernardooldz">
        <img src="https://avatars.githubusercontent.com/u/180605125?v=4" width="68" alt="Bernardo Diniz" />
      </a>
    </td>
    <td>
      <strong>Bernardo Diniz</strong><br />
      Software Developer · Next.js / TypeScript / Laravel / PHP<br />
      <a href="https://www.linkedin.com/in/bernardo-diniz-/">LinkedIn</a> · <a href="https://github.com/bernardooldz">GitHub</a>
    </td>
  </tr>
</table>
