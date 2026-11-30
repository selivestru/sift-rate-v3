FROM oven/bun:1 AS build
WORKDIR /repo
COPY package.json bun.lock ./
COPY api/package.json ./api/
COPY app/package.json ./app/
RUN --mount=type=cache,id=bun-packages,target=/var/cache/bun,sharing=locked \
    BUN_INSTALL_CACHE_DIR=/var/cache/bun bun install --frozen-lockfile --filter app
WORKDIR /repo/app
COPY app/.gitignore app/index.html app/intlayer.config.ts app/oxfmt.config.ts app/tsconfig*.json app/vite-env.d.ts app/vite.config.ts ./
COPY app/public ./public
COPY app/src ./src
ARG VITE_BASE_URL=https://api.siftrate.com/api
ENV VITE_BASE_URL=$VITE_BASE_URL
RUN bun run build

FROM caddy:2
COPY --link --from=build /repo/app/dist /srv
