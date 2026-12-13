# SiftRate API

## Setup and checks from `api/`

- On a fresh checkout and after editing `prisma/schema.prisma`, run `bun run db:generate` before `bun run build` or `bun run dev`. Import from `~/generated/prisma/client`; `src/generated/prisma/` is ignored.
- Use `bun run db:migrate` for development migrations and `bun run db:deploy` to apply committed migrations. `bun run db:reset` runs `prisma db push --force-reset` and destroys data.
- Boot validates `api/.env` against `src/app/config/env.config.ts`. The template's blank Spotify credentials fail validation. Add new keys to the schema and template; read via `ConfigService<EnvConfig, true>` with `config.get('KEY', { infer: true })`.
- No `test` script: run a `node:test` spec directly with `bun test ./test/person-detail.spec.ts` (substitute the target path). `bun run build` excludes `test/`; `lint:check` includes it, but `format:check` only covers `src/**/*.ts`.

## Request handling

- `src/main.ts` adds `/api` globally. DTOs need validation decorators on every accepted field: the global pipe transforms input and rejects non-whitelisted properties.
- `src/app.module.ts` registers throttling and auth globally. Redis-backed cookie sessions populate `@CurrentUser('userId')` on protected routes. `@Public()` skips user lookup even for signed-in callers; throttling still applies (default 20 requests per 60 seconds).
- Check the global `PrismaClientExceptionFilter` before adding per-service error handling: it maps `P2002` to 409 and `P2025` to 404.
