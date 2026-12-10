# Sirli Archa

Telegram Mini App va Bot platformasi (B bosqich: 1 mln foydalanuvchigacha mo'ljallangan).

## Loyiha tuzilishi

- `apps/` — ishga tushiriladigan jarayonlar (`api`, `bot-gateway`, `worker`, `sender`, `scheduler`, `renderer`, `admin`, `miniapp`)
- `packages/core/` — 17 ta domen moduli (`identity`, `quiz`, `guess`, `circle`, `eyes`, `letters`, `greeting`, `pair`, `leaderboard`, `groups`, `teams`, `santa`, `payments`, `notifications`, `moderation`, `campaigns`, `referral`)
- `packages/` — yordamchi paketlar (`contracts`, `db`, `events`, `cache`, `telegram`, `security`, `config`, `observability`)
- `infra/` — k8s, yuklama testlari va infratuzilma
- `docs/` — arxitektura, OpenAPI va runbooklar

## Lokal ishga tushirish

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```
