# Передача проекта — КГ Apple Village (лендинг)

Отчёт о работе с момента слияния ветки `3d-plans` в `main` (это был fast-forward до коммита `e0f13ee`) по 6 декабря 2026.
> **Ветка `cloudflare-pages`:** функция заявок перенесена с Netlify на Cloudflare Pages Functions (раздел 2а). В `main` пока остаётся вариант для Netlify. Деплоя на Cloudflare ещё не было.

Правила проекта — в `CLAUDE.md` (площадь домов только 157 м² + терраса 32 м², тексты RU и KZ, и т. д.), их нужно соблюдать.

## 1. Что сделано, по коммитам

### `6fd4ffe` — заметные кнопки, подсказка к 3D, прокрутка на телефоне
- `src/index.css` — классы `.btn-cta` (золотая кнопка с бликом), `.btn-wa` (WhatsApp), `.btn-pulse` (пульсирующее кольцо), `.hint-swipe`.
- `HeroSection`, `Header`, `StickyActionBar`, `FloatingWhatsApp`, `CalculatorSection`, `LocationAndFormSection` — кнопки заявки и WhatsApp переведены на эти классы.
- `src/three/planScene.ts` — на телефоне, пока палец крутит 3D-модель, страница больше не прокручивается: `touch-action: pan-y`, пока модель не трогают; при вращении — `none` + `preventDefault` на `touchmove`; отпускается через 1,4 с после последнего движения.
- `src/components/Plan3DViewer.tsx` — окно «Как смотреть 3D-модель» (показывается один раз за сессию, ключ `sessionStorage.av3dHintSeen`) и кнопка «?»; проп `onFail`, если WebGL недоступен.

### `bdfd14e` — новый порядок блоков, карта, орбита-галерея
- `src/App.tsx` — порядок: Hero → Инфраструктура → Планировки → Конструктив → Калькулятор → Локация+форма.
- `src/components/MasterplanSection.tsx` — **удалён** (интерактивный генплан), пункт меню убран из `Header.tsx`.
- `HeroSection` — кнопка «Выбрать планировку» ведёт на `#floorplans`.
- `src/hooks/useScrollReveal.ts` — общий IntersectionObserver: элементам с `data-reveal` ставится класс `is-in` (фото «выезжают» на зрителя).
- `InfrastructureSection` — кнопка «Видеообзор» прокручивает к видео (`#video-tour-player`) и подсвечивает его; ссылка «Открыть на YouTube» убрана; блок коммуникаций переделан (крупные заголовки, «Алматы Су» и т. д.).
- `FloorplansSection` — убрана вкладка «Рендер», только 3D (2D-картинка остаётся запасной, если WebGL не работает).
- `ConstructiveSection` — полностью переписан: фото летают по эллипсу (орбита), вкладки, короткие пункты; PDF-буклет убран из блока.
- `LocationMap.tsx` — первая (схематичная) карта; Google Maps заменены на Яндекс Карты.
- `src/i18n/translations.ts` — новые тексты RU/KZ под всё вышеперечисленное.

### `05c1090` — свои картинки коммуникаций
- `src/assets/utilities/*.webp` — 5 картинок от заказчика с прозрачным фоном (вода, котёл, зарядка, роутер, дом с ключами), обрезаны и сжаты.
- `InfrastructureSection` — картинки «влетают» сбоку и слегка покачиваются (`.reveal-float`, `.float-bob`).

### `56da67a` — точная карта, кнопки-«приманки», орбита
- `src/data/locationMapData.ts` — **сгенерированный** файл: дороги, реки, водоёмы, ВПП аэропорта из OpenStreetMap (через Overpass), упрощены, спроецированы в SVG 800×774. Скрипт генерации в репозиторий не попал; чтобы перерисовать — заново выгрузить OSM для bbox lon 76.902–77.118, lat 43.222–43.374.
- `src/components/LocationMap.tsx` — карта на этих данных: Кульджинский тракт и ВОАД золотом, Толе би и Аль-Фараби светлее, пунктир маршрута, точки 1–6 (Aport, аэропорт, ВОАД, Толе би, Аль-Фараби, школа), пин городка по координатам 2GIS **43.347236, 77.064953**, стрелка севера, масштаб 2 км, подпись © OpenStreetMap (обязательна по лицензии ODbL).
- `LocationAndFormSection` — ссылки «Яндекс Карты» и «2GIS» ведут точно на городок.
- `src/index.css` — `.tap-me` (неактивные вкладки с бегущей золотой рамкой и стрелкой), золотое кольцо у центрального фото орбиты; `FloorplansSection` и `ConstructiveSection` используют `.tap-me` для неактивных вкладок.
- `ConstructiveSection` — нажатие на вкладку выводит её фото в центр орбиты; повторное нажатие — следующее фото этой вкладки.

### `5d941bf` — PDF работает в подпапке
- `src/utils/whatsapp.ts` — `BOOKLET_URL` строится от `import.meta.env.BASE_URL` (нужно для GitHub Pages).
- `.gitignore` — добавлена папка `dist-gh` (сборка для GitHub Pages).

### `3a7ee32` — попап с подарком, телефон с +7, меньше текста у планировок
- `src/components/LeadPopup.tsx` — окно «Скидка 10 000 000 ₸ — предчистовая отделка в подарок» с формой (имя + телефон). Появляется через **30 с** (`SHOW_AFTER_MS`) или, на компьютере, при уходе курсора к закрытию вкладки (не раньше 12 с). Один раз за визит (`sessionStorage.avOfferPopupSeen`), не показывается тем, кто уже отправил заявку (`localStorage.avLeadSent`), ждёт, пока человек печатает или видит основную форму.
- `src/components/PhoneInput.tsx` + `src/utils/phone.ts` — поле телефона с фиксированным «+7» и ровно 10 цифрами. Ввод «8 707…», «+7 707…», «7 707…», вставка «+7 (707) 123-45-67» — всё приводится к одним 10 цифрам; лишняя цифра в конце игнорируется. Отправляется в формате `+77071234567`.
- `src/utils/lead.ts` — общая отправка заявки (`sendLead`) для обеих форм.
- `netlify/functions/submit-lead.mts` — сервер тоже нормализует телефон к `+7XXXXXXXXXX` и требует ровно 10 цифр.
- `LocationAndFormSection` — баннер с подарком над формой, новое поле телефона с подсказкой.
- `FloorplansSection` — у 3D-модели оставлены только название, три карточки (157 м² + терраса 32 м², спальни, санузлы), примечание о чертежах и кнопки WhatsApp / «Записаться на просмотр». Убраны описание, список преимуществ, экспликация помещений, легенда с цветными точками, подсказка «наведите на номер», кнопка PDF.

### Ветка `cloudflare-pages` — переезд функции заявок на Cloudflare Pages
- `netlify/functions/submit-lead.mts` → **`functions/api/submit-lead.ts`** (перемещён через `git mv`, история сохранена). Теперь это Pages Function `POST /api/submit-lead`: экспорт `onRequest({ request, env })`, переменные берутся из `env` вместо `Netlify.env.get`, IP — из заголовка `CF-Connecting-IP` вместо `context.ip`. Вся логика без изменений: 405 не на POST, 400 на битый JSON, honeypot `website` (молча «ok»), нормализация телефона к `+7XXXXXXXXXX` и 422 без имени или 10 цифр, dry-run без `AMOCRM_SUBDOMAIN`/`AMOCRM_ACCESS_TOKEN`, создание сделки через `/api/v4/leads/complex` + примечание, пользовательские поля `AMOCRM_CF_*`. Типы Cloudflare описаны прямо в файле — новых зависимостей нет.
- `src/utils/lead.ts` — формы отправляют на `/api/submit-lead` вместо `/.netlify/functions/submit-lead`.
- `wrangler.toml` — проект `avkzclaude`, `pages_build_output_dir = "dist"`, `compatibility_date`; в комментариях — настройки сборки и список секретов (значений там нет).
- `public/_headers` — те же заголовки кэша, что в `netlify.toml` (`/assets/*` на год, PDF).
- `.gitignore` — `.dev.vars` (локальные секреты wrangler) и `.wrangler/`.
- `README.md`, `.env.example` — хостинг и переменные описаны для Cloudflare.
- `netlify.toml` и пакет `@netlify/functions` в `devDependencies` не трогал — на Cloudflare они не мешают; удалить, когда от Netlify откажутся окончательно.

### Коммит `755ebd0` (первая версия этого файла)
- `HANDOFF.md` — этот отчёт.
- `.claude/launch.json` — конфигурация dev-сервера для Claude Code (`npm run dev`, порт 5173).

## 2. Netlify

- Сайт: **https://avkzclaude.netlify.app** (имя `avkzclaude`, команда «Alikhan Sultanov’s team»). Своего домена нет.
- Доступ: **публичный** — пароля и SSO/Team-защиты нет (проверено 6.12.2026, отвечает 200).
- Связан с репозиторием `svltanovv/avkzclaude`, ветка `main`, автосборка включена (`npm run build`, публикация `dist`, функции `netlify/functions`; см. `netlify.toml`).
- Функция: `submit-lead` (приём заявок → amoCRM).
- **Переменные окружения: не задано ни одной.** Ожидаются (список из `.env.example`):
  - `AMOCRM_SUBDOMAIN`, `AMOCRM_ACCESS_TOKEN`, `AMOCRM_PIPELINE_ID`, `AMOCRM_STATUS_ID` — без первых двух функция работает в режиме dry-run;
  - необязательные `AMOCRM_CF_*` (ID пользовательских полей amoCRM для UTM, ClientID, лота, контекста кнопки);
  - `VITE_YM_ID`, `VITE_GA_ID` — Яндекс Метрика и GA4 (подставляются при сборке);
  - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` — использовались генпланом, сейчас не нужны.
- Деплои делались **с локальной сборки через CLI**, чтобы не тратить минуты сборки Netlify:
  `netlify deploy --prod --no-build --dir=dist --functions=netlify/functions --message "..."`.
  Сейчас опубликован деплой коммита `05c1090`.
- **Аккаунт исчерпал кредиты**: Netlify отвечает `Account credit usage exceeded - new deploys are blocked until credits are added`. Коммиты `56da67a` и новее на Netlify не выложены.

## 2а. Cloudflare Pages (ветка `cloudflare-pages`, ещё не развёрнуто)

- Проект в Cloudflare **ещё не создан**, деплоя не было.
- Чтобы развернуть: Cloudflare → Workers & Pages → Create → Pages → подключить репозиторий `svltanovv/avkzclaude`, ветка (`cloudflare-pages` или `main` после слияния), build command `npm run build`, output `dist`, переменная сборки `NODE_VERSION=20`. Папку `functions/` Cloudflare подхватит сам.
- Секреты (Settings → Variables and Secrets): `AMOCRM_SUBDOMAIN`, `AMOCRM_ACCESS_TOKEN`, при желании `AMOCRM_PIPELINE_ID`, `AMOCRM_STATUS_ID`, `AMOCRM_CF_*`. Для аналитики — переменные сборки `VITE_YM_ID`, `VITE_GA_ID`.
- SPA: в `dist` нет `404.html`, поэтому Cloudflare Pages сам отдаёт `index.html` на любые пути (аналог редиректа из `netlify.toml`).
- Логи dry-run-заявок: Cloudflare → проект → Deployments → нужный деплой → Functions → Real-time logs.
- Проверено локально (6.12.2026): функцию вызывали напрямую тестовыми запросами с подменённым `fetch` — 405, 400, honeypot, 422 (короткий номер, пустое имя), dry-run («8 707 123 45 67» → `+77071234567`), режим amoCRM (сделка + примечание с IP, воронка, этап, поле UTM). Строгая проверка типов файла (`tsc --strict`) проходит, `npm run build` проходит. В настоящем рантайме Cloudflare (`wrangler pages dev`) не запускал — wrangler не установлен.

## 3. GitHub Pages (временное превью)

- **https://svltanovv.github.io/avkzclaude/** — ветка `gh-pages`, в ней только собранный сайт (коммит `3a7ee32`).
- Собирается отдельно с `base=/avkzclaude/` в папку `dist-gh` (см. команды ниже).
- **Форма заявки на Pages не работает**: на GitHub Pages нет серверных функций (ни Netlify, ни Cloudflare). Посетитель увидит ошибку и кнопку WhatsApp.

## 4. Что не работает или не доделано

1. **Заявки не доходят до amoCRM**: в Netlify нет переменных `AMOCRM_*`, функция принимает заявку, отвечает «ok» и только пишет её в лог функции (dry-run). Посетитель видит «успешно отправлено». Нужно задать переменные (scope: Functions) и проверить реальной заявкой.
2. **Netlify заблокирован по кредитам** — новые деплои не проходят. После пуша в `main` автосборка тоже упрётся в этот лимит.
3. На GitHub Pages не работает форма (см. выше).
4. Метрика и GA4 не настроены (нет `VITE_YM_ID`, `VITE_GA_ID`) — события `trackEvent` никуда не уходят.
5. Остатки генплана: `src/services/lotsService.ts`, `src/data/lots.json`, состояние `selectedLot` в `App.tsx` и плашка «выбранный лот» в форме — теперь ничто не выбирает лот, код можно удалить.
6. В `translations.ts` и `src/data/floorplans.ts` остались неиспользуемые тексты (легенда планировок, экспликация, описание и преимущества вариантов, кнопка PDF у планировок) — можно почистить.
7. Телефон: единственный неоднозначный случай — если человек без «+» наберёт «7 777 123 45 67» по одной цифре, поле покажет «777 712 34 56» (11-я цифра не влезет). С «+», с 8, вставкой или без кода — всё правильно.
8. Скрипт, генерирующий `locationMapData.ts` из OpenStreetMap, не сохранён в репозитории.
9. Сборка предупреждает о чанке > 500 КБ (three.js уже грузится лениво, основной бандл можно ещё дробить).
10. Ветка `3d-plans` на GitHub осталась, хотя уже слита.
11. Cloudflare Pages: проект не создан, секреты не заданы, функция не проверена в настоящем рантайме Cloudflare (только локальный вызов). После развёртывания отправить одну тестовую заявку и проверить логи / amoCRM.
12. В ветке `cloudflare-pages` функции Netlify больше нет: если собрать эту ветку на Netlify, форма перестанет работать. До слияния в `main` Netlify продолжает собирать `main` со старой функцией.

## 5. Решения: что просил заказчик и что решено самостоятельно

**По просьбе заказчика**
- Запуск локально, слияние `3d-plans` в `main`, деплой на Netlify без трат минут сборки (через CLI), затем GitHub Pages.
- Заметные кнопки заявки, планировок, WhatsApp; фикс прокрутки при вращении 3D на телефоне; подсказка к 3D.
- Hero: «Выбрать планировку»; фото галереи «выезжают» на зрителя; кнопка видео прокручивает к ролику; убрать «Открыть на YouTube».
- Коммуникации: жирное «Алматы Су», котёл Daewoo на 300 м², зарядка электромобиля, интернет, госакт; потом — 5 его картинок с прозрачным фоном.
- Убрать интерактивный генплан, планировки на его место; убрать вкладку «Рендер» (только 3D).
- Конструктив: орбита фото, выделенные вкладки, очень короткие пункты, без PDF-буклета; нажатие на вкладку выводит фото в центр.
- Карта локации с реальными дорогами и временем: Aport 5 мин, ВОАД 10–15, Толе би 15, Аль-Фараби 20–25, аэропорт 10, школы и сады рядом; Яндекс Карты вместо Google; «5 минут Aport» вместо «15–20 минут».
- Попап с предложением «скидка 10 млн ₸ — предчистовая отделка в подарок», такое же предложение в форме.
- Телефон: чтобы номер с 8 не терял последнюю цифру в amoCRM.
- Планировки: оставить только 157 + 32 м², спальни, санузлы, примечание о чертежах, кнопки WhatsApp и «Записаться»; остальное убрать.

**Решено самостоятельно**
- Время появления попапа — 30 с + exit-intent на компьютере (после 12 с), один раз за визит, не мешать вводу и не показывать при видимой форме.
- Тексты попапа («Только при заявке с сайта», «закрепим подарок за вами…») и подсказки у телефона.
- Способ починки телефона: фиксированный «+7» + 10 цифр, проверка кодов операторов, плюс нормализация на сервере.
- Карта по данным OpenStreetMap (а не рисованная схема), точка городка по 2GIS; на телефоне подписи дорог скрыты (их заменяет нумерованный список); метка детсада у самого пина скрыта, чтобы не перекрывалась.
- Стиль кнопок (золотой градиент, блик, пульс, бегущая рамка), анимации, порядок фото на орбите и тайминги (3,4 с авто, 9 с задержка после нажатия).
- Сообщение WhatsApp/ошибка формы на Pages оставлены как есть.
- Перенос на Cloudflare (по просьбе заказчика): путь `functions/api/submit-lead.ts`, `wrangler.toml`, работа в ветке `cloudflare-pages` без деплоя и без пуша в `main`.
- Решено самостоятельно при переносе: старый Netlify-файл перемещён, а не скопирован; типы Cloudflare описаны в файле вместо пакета `@cloudflare/workers-types`; добавлены `public/_headers` и игнор `.dev.vars`/`.wrangler/`; `netlify.toml` оставлен.
- Деплой на Pages через отдельную ветку `gh-pages` (без пуша `main`, чтобы не запускать автосборку Netlify) — до этого запроса `main` на GitHub не отправлялся.

## 6. Как запустить

Нужен Node.js 20+ (проверено на 24).

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # проверка типов + сборка в dist/
npm run preview      # посмотреть собранный dist/
```

Сборка и публикация на GitHub Pages (на Windows в Git Bash нужен `MSYS_NO_PATHCONV=1`, иначе путь `/avkzclaude/` искажается):

```bash
MSYS_NO_PATHCONV=1 npx vite build --base=/avkzclaude/ --outDir dist-gh --emptyOutDir
touch dist-gh/.nojekyll && cp dist-gh/index.html dist-gh/404.html
cd dist-gh && git init -b gh-pages && git add -A && git commit -m "deploy" \
  && git push -f https://github.com/svltanovv/avkzclaude.git gh-pages:gh-pages && rm -rf .git
```

Проверка функции заявок в рантайме Cloudflare локально (скачает wrangler):

```bash
npm run build
npx wrangler pages dev dist      # сайт + /api/submit-lead на http://localhost:8788
# секреты для локального теста — в файл .dev.vars (он в .gitignore): AMOCRM_SUBDOMAIN=… и т. д.
```

Деплой на Cloudflare Pages вручную, без подключения репозитория (после создания проекта):

```bash
npm run build
npx wrangler pages deploy dist --project-name avkzclaude
```

Деплой на Netlify с локальной сборки (только для `main`, после пополнения кредитов):

```bash
npm run build
netlify deploy --prod --no-build --dir=dist --functions=netlify/functions --message "описание"
```

В `main` (вариант для Netlify) функцию заявок можно проверить локально через `netlify dev` (без `AMOCRM_*` в `.env` работает dry-run); в ветке `cloudflare-pages` — через `npx wrangler pages dev dist` (см. выше).
