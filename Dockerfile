# Multi-stage Dockerfile for Sirli Archa monorepo (8 runtime roles via ROLE)
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@10.0.0 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY packages/cache/package.json packages/cache/
COPY packages/config/package.json packages/config/
COPY packages/contracts/package.json packages/contracts/
COPY packages/core/package.json packages/core/
COPY packages/db/package.json packages/db/
COPY packages/events/package.json packages/events/
COPY packages/observability/package.json packages/observability/
COPY packages/security/package.json packages/security/
COPY packages/telegram/package.json packages/telegram/
COPY apps/api/package.json apps/api/
COPY apps/bot-gateway/package.json apps/bot-gateway/
COPY apps/worker/package.json apps/worker/
COPY apps/sender/package.json apps/sender/
COPY apps/scheduler/package.json apps/scheduler/
COPY apps/renderer/package.json apps/renderer/
COPY apps/admin/package.json apps/admin/
COPY apps/miniapp/package.json apps/miniapp/
RUN pnpm install --frozen-lockfile

FROM deps AS builder
COPY . .
RUN pnpm build

FROM node:22-alpine AS runner
RUN corepack enable && corepack prepare pnpm@10.0.0 --activate
WORKDIR /app

ARG ROLE=api
ENV ROLE=${ROLE}
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps ./apps

EXPOSE 3000
CMD ["sh", "-c", "if [ \"$ROLE\" = \"miniapp\" ]; then pnpm --filter @sa/miniapp preview --port ${PORT} --host 0.0.0.0; else node apps/${ROLE}/dist/server.js; fi"]
