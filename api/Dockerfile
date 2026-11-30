FROM oven/bun:1 AS manifests
WORKDIR /repo
COPY package.json bun.lock ./
COPY api/package.json ./api/
COPY app/package.json ./app/

FROM manifests AS deps
RUN --mount=type=cache,id=bun-packages,target=/var/cache/bun,sharing=locked \
    BUN_INSTALL_CACHE_DIR=/var/cache/bun bun install --frozen-lockfile --filter api

FROM manifests AS prod-deps
RUN --mount=type=cache,id=bun-packages,target=/var/cache/bun,sharing=locked \
    BUN_INSTALL_CACHE_DIR=/var/cache/bun bun install --frozen-lockfile --filter api --production

FROM node:22-slim AS compile
WORKDIR /repo
COPY --from=manifests /usr/local/bin/bun /usr/local/bin/bun
COPY --from=deps /repo/node_modules ./node_modules
COPY --from=deps /repo/api/node_modules ./api/node_modules
WORKDIR /repo/api
COPY api/package.json api/prisma.config.ts api/tsconfig.json api/tsconfig.build.json ./
COPY api/prisma/schema.prisma ./prisma/
ENV DATABASE_URL=postgres://build:build@localhost:5432/build
RUN bun run db:generate
COPY api/nest-cli.json ./
COPY api/src ./src
RUN node node_modules/@nestjs/cli/bin/nest.js build
RUN ! grep -rE "require\(['\"]~/" dist/src

FROM compile AS build
COPY api/prisma/migrations ./prisma/migrations

FROM node:22-slim AS runtime
WORKDIR /repo/api
ENV NODE_ENV=production
COPY --link --from=prod-deps /repo/node_modules /repo/node_modules
COPY --link --from=prod-deps /repo/api/node_modules ./node_modules
COPY --link --from=compile /repo/api/dist ./dist
COPY --link api/package.json ./
USER node
CMD ["node", "dist/src/main"]
