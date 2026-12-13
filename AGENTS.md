# SiftRate monorepo

SiftRate is a personal media archive. When product choices are ambiguous, prioritize the user's timeline over aggregate ratings.

- Run `bun install` at the root (one `bun.lock`). The root has no scripts. Run `bun run dev`, `bun run build` and checks inside each workspace. See [app/AGENTS.md](app/AGENTS.md) and [api/AGENTS.md](api/AGENTS.md) for generation and test commands.
- Local setup uses three separate `.env` files, each with its own `.env.example`: root for Compose, `api/` for Nest and Prisma, `app/` for Vite. Start just the dependencies with `docker compose up -d db redis minio` from the root.
- Keep `app/.env`'s `VITE_BASE_URL` inclusive of `/api` (local default `http://localhost:5000/api`). `api/.env`'s `ORIGIN` must match the SPA origin (`http://localhost:3000`) for cookie sessions.
- CI runs `bun run lint:check` then `bun run format:check` in each workspace. Lefthook runs fixes in parallel and restages changes. API fix scripts include package-wide globs even when passed staged paths; check for unrelated edits.
- In both packages `~/` resolves to that package's `src/`. Prefer it over long relative imports. Use `import type` for type-only dependencies. Omit code comments unless explicitly requested.
