# panela-cheia-e2e-web

Testes automatizados do projeto Panela Cheia: testes de API REST e testes de ponta a ponta (e2e) no navegador, feitos com Playwright.

## Pré-requisitos

- Node.js 20 ou superior
- Repositório `panela-cheia` rodando localmente:
  - API em `http://localhost:3333`
  - Site em `http://localhost:5173`

## Instalação

```bash
npm install
npx playwright install
```

## Como rodar

```bash
# Todos os testes
npx playwright test

# Só os testes de API
npx playwright test --project=api

# Só os testes de tela no Chromium
npx playwright test --project=chromium

# Abrir o último relatório
npx playwright show-report
```

## Estrutura

```
tests/
  api/                  testes de API REST, sem navegador
  e2e/                  testes de tela
  setup/                login único, que salva a sessão
fixtures/               objetos prontos para os testes
pages/                  Page Objects: seletores e ações de cada tela
playwright.config.ts    configuração dos projetos
```

## Projetos

- **setup**: roda uma vez e salva a sessão em `playwright/.auth/usuario.json`.
- **api**: testes de API, com `baseURL` em `http://localhost:3333`.
- **chromium, firefox, webkit**: testes de tela. Dependem do setup e usam a sessão salva.

## Integração contínua

O workflow `.github/workflows/playwright.yml` roda os testes a cada push. Ele baixa a aplicação, instala as dependências, sobe a API e o site, espera as portas responderem e roda os testes. O relatório fica disponível como artefato da execução.