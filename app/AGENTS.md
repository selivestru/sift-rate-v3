# SiftRate web app

## Build and test from `app/`

- `bun run build` runs `intlayer build` → `tsc -b` → `vite build`. After route changes, run `bun run dev` first so Vite regenerates `src/app/routeTree.gen.ts` before type checking. Never edit the tree by hand.
- Use `bun run test` (Vitest), not `bun test`. Only `src/**/*.test.ts` runs, in Node. To focus a file, append its path to `bun run test`.
- `bun run oxc` rewrites files (oxfmt then oxlint). Use `lint:check` and `format:check` for read-only checks.

## Feature boundaries

- Keep `src/app/routes/` for guards, loading and rendering. `_app.tsx` allows guests; it redirects only signed-in users missing a username to `/complete-profile`.
- Put feature code in `src/modules/<feature>/`. Expose public files via `export *` in `index.ts`; import across features through `~/modules/<feature>`, never deep paths.
- Use `~/common/api` for cookies and `Accept-Language`. Map server field errors with `applyApiFormError`. Update or invalidate affected queries after writes: `staleTime` defaults to `Infinity`, with retries and window-focus refetch disabled.
- Read browser storage through `getStorageItem` in `src/common/utils/storage.ts` with a Zod schema and fallback.

## UI conventions

- Colocate copy in `*.content.ts`. Intlayer requires English, Ukrainian and Russian; the router ignores these files even under `routes/`.
- Check [DESIGN.md](DESIGN.md) and `src/common/ui/` before adding controls. Use `reicon-react` despite the Lucide setting in `components.json`.
- Use named arrow exports for components and helpers. Local `function RouteComponent()` is fine. Use global `React.*` types without importing them, and `condition && <Component />` for one-sided rendering.
