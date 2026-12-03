# igluu-platform

SaaS de agendamento e gestão. A interface Next.js fica em `apps/web` e a API Go com PostgreSQL fica em `apps/api`. O [portfólio institucional](https://github.com/iweti/igluu-web) tem repositório e deploy próprios.

## Desenvolvimento

Com Node.js 22.18 ou superior, rode `npm ci` e `npm run dev` em `apps/web`. O SaaS abre na porta 3000, com dados de demonstração por padrão. A raiz encaminha para `/login`. O agendamento público fica em `/agendar`.

Para executar com a API real, use Go 1.25 ou superior e Docker Compose.

1. Na raiz, defina `BOOKINFY_POSTGRES_PASSWORD` localmente e rode `docker compose -f apps/api/compose.yaml up -d --wait db`.
2. Em `apps/api`, defina `BOOKINFY_DATABASE_URL` no formato `postgres://bookinfy:SENHA_CODIFICADA@127.0.0.1:5432/bookinfy?sslmode=disable`. Execute `go run ./cmd/bookinfy migrate`.
3. No mesmo diretório, rode `BOOKINFY_LISTEN_ADDR=127.0.0.1:8090 BOOKINFY_COOKIE_SECURE=false go run ./cmd/bookinfy serve`. Desabilite cookies seguros somente para HTTP local.
4. Em `apps/web`, copie `.env.example` para `.env.local` e inicie o frontend. Uma chamada para `/api/healthz` no frontend deve retornar `{"ok":true,"api":"ready"}` após consultar a API.

Use a URL da API em `BOOKINFY_API_URL`, a origem do navegador em `BOOKINFY_WEB_ORIGIN` e `NEXT_PUBLIC_BOOKINFY_MODE=live` para habilitar o modo integrado.

Em `apps/web`, rode `npm test`, `npm run lint`, `npm run build`, `npm run typecheck` e `npm run test:e2e` no modo de demonstração. Em `apps/api`, rode `go test -race ./...` com `BOOKINFY_TEST_DATABASE_URL` apontando para um PostgreSQL de desenvolvimento. As migrations ficam em `apps/api/internal/postgres`.

O guia no vault tem os exemplos de provisionamento. Use os caminhos deste README para a estrutura do monorepo. [Guia de operação](https://github.com/iweti/iweti-obsidian/blob/main/bookinfy/Operacoes/Executar%20etapa%202.md)
