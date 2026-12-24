# Contribuindo com o Drop.QI

Obrigado pelo interesse em contribuir com o **Drop.QI**! Este guia reúne o fluxo de desenvolvimento, padrões do repositório e verificações esperadas antes de abrir um Pull Request.

## Como configurar o ambiente local

Você não precisa de chaves de API para contribuir: sem variáveis de ambiente configuradas, o app roda em **modo local** usando fixtures em memória.

```bash
git clone https://github.com/bernardooldz/drop.qi.git
cd drop.qi
npm install
npm run dev
```

- App local: `http://localhost:3000`
- Storybook do design system: `npm run storybook` (`http://localhost:6006`)
- Simular o cron diário localmente: `curl http://localhost:3000/api/cron`

Caso queira testar com Upstash Redis e Google Gemini reais, copie `.env.example` para `.env.local` e preencha apenas as variáveis desejadas. **Nunca commite `.env.local` nem credenciais.**

## Fluxo de branches e Pull Requests

1. Crie sua branch a partir de `homolog` usando um prefixo descritivo:
   - `feat/...` para novas funcionalidades
   - `fix/...` para correções de bug
   - `docs/...` para documentação
   - `chore/...` para manutenção, dependências ou tooling
2. Mantenha os PRs focados em um único objetivo e abra o PR apontando para `homolog` (que depois é promovida para `main`).
3. Descreva claramente o **porquê** da mudança, como validar e, para alterações de UI, inclua screenshots ou valide no Storybook.

## Padrão de commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/pt-br/) com mensagens curtas em português no imperativo:

- `feat: adiciona tema sazonal de Páscoa`
- `fix: corrige fuso horário do selo Hoje`
- `docs: atualiza contrato OpenAPI do /api/cron`
- `test: cobre virada de ano em getActiveEvent`

## Checklist antes de abrir o PR

Execute os comandos abaixo e garanta que todos passem sem erros:

```bash
npm run typecheck
npm test
DROPQI_USE_FIXTURES=1 npm run build
```

Se a mudança tocar componentes do design system:

- Atualize ou adicione stories correspondentes em `stories/` e valide com `npm run build-storybook`.
- Respeite a identidade visual neobrutalista (bordas `border-ink`, sombras `shadow-brutal*`, mobile-first e suporte a `prefers-reduced-motion`).

Se a mudança adicionar ou atualizar dependências:

- Rode `npm audit` e evite introduzir vulnerabilidades conhecidas.

## Segurança

Para reportar vulnerabilidades de segurança, **não abra uma issue pública**. Siga as instruções de reporte privado em [SECURITY.md](./SECURITY.md).

## Licença

Ao contribuir com este repositório, você concorda que suas contribuições serão licenciadas sob a licença [MIT](./LICENSE).
