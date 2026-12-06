# КГ Apple Village (`applevillage.kz`) — MVP

Сайт-лендинг клубного коттеджного городка **Apple Village** от застройщика **QZNA Development** (с. Туздыбастау, въезд с Кульджинского тракта).

## Стек
- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4 (mobile-first, RU / KZ)
- **Хостинг и serverless:** Cloudflare Workers со статическими ассетами (`wrangler.toml`): сайт из `dist/`, обработчик заявок `worker/index.ts` → `POST /api/submit-lead` → amoCRM
- **Страницы:** основной сайт `/` и рекламная страница `/landing` (одна форма, `noindex`)
- **Аналитика и CRM:** Яндекс.Метрика (Вебвизор + Карта кликов), GA4, делегированный трекинг `[data-track]` и `[data-lot-id]`, honeypot-защита форм и отправка заявок в amoCRM REST API v4.

## Локальный запуск
```bash
npm install
npm run dev
```

Локально вместе с обработчиком заявок (как на Cloudflare):
```bash
npm run build
npx wrangler dev        # http://localhost:8787, секреты — в .dev.vars (в .gitignore)
```

## Переменные окружения
Полный список — в [.env.example](./.env.example). Значения в репозиторий не пишутся.
- **Переменные сборки** (Cloudflare → Workers & Pages → avkzclaude → Settings → Build → Variables): `VITE_YM_ID`, `VITE_GA_ID` (Метрика, GA4), `VITE_FB_PIXEL_ID` (Meta Pixel), `VITE_FLATRIS_CID` (Flatris), `NODE_VERSION=20`. Подставляются при сборке — после изменения нужна новая сборка.
- **Секреты Worker** (Settings → Variables and Secrets или `npx wrangler secret put NAME`): `AMOCRM_SUBDOMAIN`, `AMOCRM_ACCESS_TOKEN`, `AMOCRM_PIPELINE_ID`, `AMOCRM_STATUS_ID`, `AMOCRM_CF_*` — интеграция `worker/index.ts` с amoCRM REST API v4 (без первых двух — режим dry-run).

## Сборка и деплой на Cloudflare
Build command `npm run build`, deploy command `npx wrangler deploy` (Cloudflare собирает из ветки `main`).
