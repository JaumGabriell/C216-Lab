# Roomly

Roomly é uma aplicação full-stack para reserva de salas e espaços corporativos. Usuários
podem consultar espaços ativos, criar reservas e cancelá-las; administradores podem cadastrar,
ativar/desativar e excluir espaços e acompanhar as reservas.

## Tecnologias

- **Frontend:** React, Vite, JavaScript, Vitest, Testing Library e Playwright
- **Backend:** Python, FastAPI, SQLAlchemy, Alembic, Pytest e Ruff
- **Persistência:** PostgreSQL
- **Execução:** Docker Compose e GitHub Actions

## Pré-requisitos

Docker e Docker Compose são suficientes para executar a aplicação. Para os comandos locais,
instale Python 3.11 com Poetry, Node.js 22 e npm.

## Configuração e execução

```bash
cp .env.example .env
make compose-up-build
```

Após a inicialização:

- frontend: http://localhost:5173
- API e documentação OpenAPI: http://localhost:8000/docs
- health check: http://localhost:8000/health

O Compose aplica automaticamente as migrações Alembic antes de iniciar a API. Os valores do
`.env.example` são apenas valores locais de desenvolvimento; não versione credenciais reais.
Contas com e-mail terminado em `@admin.com` recebem o perfil administrativo.

## Estrutura

```text
backend/
  app/api/routes/    rotas HTTP
  app/service/       regras de negócio
  app/schemas/       validação e contratos
  models/            modelos SQLAlchemy
  repositories/      acesso ao banco
  alembic/           migrações versionadas
frontend/
  src/components/    telas e componentes React
  src/services/      consumo da API
  src/tests/         testes unitários, integração e E2E
```

## Comandos

```bash
make help            # lista todos os comandos
make test            # testes backend
make test-front      # Vitest, Testing Library e Playwright
make lint            # Ruff
make lint-front      # ESLint
make build-front     # build de produção do frontend
make migrate         # aplica migrações no banco configurado
make migration m="descricao"  # cria uma nova migração
make compose-down    # para os serviços
```

O teste E2E inicia uma API isolada com SQLite, executa as migrações e valida pelo navegador o
fluxo de cadastro de administrador, criação de espaço, cadastro de usuário e criação de reserva.
Ele também recarrega a página para confirmar que a reserva foi persistida.

## CI e entrega

Os workflows em `.github/workflows` executam testes, lint, formatação, build e E2E. A entrega
deve permanecer na branch `projeto-final`, com um Pull Request aberto para `main` e os Checks
aprovados.

Link do vídeo: https://youtu.be/14QJAAUuZl0

