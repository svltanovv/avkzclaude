# Передача проекта — КГ Apple Village (лендинг)

Отчёт о работе с момента слияния ветки `3d-plans` в `main` (это был fast-forward до коммита `e0f13ee`) по 6 декабря 2026.
> **С 6.12.2026 `main` рассчитан на Cloudflare Workers со статическими ассетами** (раздел 2а): сайт из `dist/`, заявки — `worker/index.ts` (`POST /api/submit-lead`). Функций Netlify и Pages Functions больше нет. Если Netlify снова соберёт `main`, сайт откроется, но форма заявок работать не будет. Деплоя на Cloudflare из этой сессии не делалось.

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

### Ветка `polish` (`1354ff7`, `d9d28ca`, `b3fca02`), влита в `main` fast-forward
- `1354ff7` — удалён код интерактивного генплана: `src/services/lotsService.ts`, `src/data/lots.json`, выбор лота в `App.tsx` и плашка лота в форме, неиспользуемые тексты генплана в `translations.ts`, переменные Supabase из `.env.example`.
- `d9d28ca` — слияние `cleanup-genplan` и `cloudflare-pages` (функция заявок на Cloudflare, см. выше).
- `b3fca02` — фото и сканы планировок переведены в WebP (5,4 → 1,9 МБ).

### Галочка согласия, Meta Pixel, Flatris (после слияния `polish`)
- `src/components/ConsentCheckbox.tsx` (новый) — галочка «Согласен на обработку персональных данных» / «Жеке деректерді өңдеуге келісемін». По умолчанию **не отмечена**.
- **Изменено (по просьбе заказчика):** во всех трёх формах (основная, попап, /landing) галочка теперь **отмечена по умолчанию** и снова ставится после успешной отправки; если человек сам её снял — заявка не уходит, под галочкой ошибка.
- `LocationAndFormSection.tsx` и `LeadPopup.tsx` — без галочки заявка не отправляется: под галочкой появляется ошибка «Отметьте согласие, чтобы отправить заявку» / «Өтінімді жіберу үшін келісімді белгілеңіз» (как у телефона), запрос на сервер не уходит. Когда галочку ставят, ошибка исчезает.
- `src/i18n/translations.ts` — ключи `location.consentLabel` и `location.consentRequired` (тип `Translations`, RU и KZ).
- `src/utils/tracking.ts`:
  - `initAnalytics`: если задан `VITE_FB_PIXEL_ID` (только цифры) — стандартный код Meta Pixel (`fbevents.js`, `fbq('init', id)` + `fbq('track', 'PageView')`); если задан `VITE_FLATRIS_CID` — подключается `https://app.flatris.com.ua/public/web.js?cid=<id>&hl=ru`;
  - `trackEvent`: на событие `form_submit_success` (обе формы) вызывается `fbq('track', 'Lead')`, если пиксель загружен.
  - Без переменных код пикселя и Flatris в сборку не попадает вовсе.
- `.env.example`, `wrangler.toml`, разделы 2 и 2а — новые переменные `VITE_FB_PIXEL_ID`, `VITE_FLATRIS_CID` (значений в репозитории нет).
- Проверено 6.12.2026: `npm run build` без ошибок. В `npm run dev` на мобильном экране (375×812) обе формы: без галочки — ошибка и ни одного запроса, с галочкой — заявка уходит (основная форма RU, «8 707 123 45 67» → `+77071234567`; попап KZ, `+77015554433`), после успешной отправки вызывается `fbq('track','Lead')`. Отдельная сборка с тестовыми ID подтвердила, что код пикселя и Flatris попадает в бандл. На настоящем ID пикселя и Flatris не проверялось.

### Ветка `landing-page` — рекламная страница /landing (влита в `main` fast-forward)
- **Адрес:** `/landing` (и `/landing/`). Основной сайт на `/` не менялся.
- `src/App.tsx` — если `location.pathname` равен `/landing` или `/landing/`, рендерится `LandingPage`, иначе обычный сайт (`MainSite`). `LandingPage` грузится отдельным чанком (`React.lazy`, ~10 КБ), поэтому основной сайт её код не скачивает.
- `public/_redirects` — `/landing /index.html 200` и `/landing/ /index.html 200` (Cloudflare; на Netlify и так стоит общий редирект из `netlify.toml`). На Workers работают вместе с `html_handling = "none"` в `wrangler.toml`.
- `src/components/LandingPage.tsx` — мобильная страница:
  - первый экран: фото (вид на городок сверху), заголовок и подзаголовок из текстов hero (157 м² + терраса 32 м², «самый близкий к Алматы»), сразу под ними **единственная форма**: имя, телефон (`PhoneInput`, +7), галочка согласия, кнопка «Получить консультацию» / «Кеңес алу»; под формой четыре карточки из hero (39 домов, 157 м², 6 соток, 0% на 1 год);
  - 6 преимуществ с иконками («5 мин до Aport Mall East, 10 мин до аэропорта», «157 м² + терраса 32 м²», бассейн 200 м², 2 бани, 2 КПП 24/7, рассрочка 0%) — из существующих текстов;
  - полоса из 6 фото (листается пальцем);
  - закреплённая кнопка «Оставить заявку» внизу — только прокручивает к форме и ставит курсор в поле имени; после отправки заявки исчезает;
  - переключатель RU/KZ как на основном сайте;
  - `<meta name="robots" content="noindex, nofollow">` добавляется при открытии страницы.
- На `/landing` **нет** номера телефона, ссылок `tel:` и `wa.me`, слова «WhatsApp», `StickyActionBar`, `FloatingWhatsApp`, `LeadPopup`. При ошибке отправки — «Не удалось отправить, попробуйте ещё раз» и кнопка повтора, без WhatsApp. Подпись поля — просто «Телефон».
- Заявка: `sendLead` с `buttonContext: 'landing_form'` (в amoCRM видно в примечании «Контекст кнопки/формы»). После успеха — «Спасибо, мы свяжемся с вами» / «Рахмет, біз сізбен хабарласамыз».
- Meta Pixel на `/landing`: `PageView` при загрузке (общий `initAnalytics`), `ViewContent` (`content_name: landing_form`) когда форма впервые видна наполовину, `Lead` один раз при успешной отправке (повторные нажатия во время отправки и после успеха игнорируются). Новая функция `trackPixel` в `src/utils/tracking.ts`.
- `src/i18n/translations.ts` — блок `landing` (тип `Translations`, RU и KZ).
- Проверено 6.12.2026: `npm run build` без ошибок; `/landing` открывается в `npm run dev` и `npm run preview` (200, рендерится лендинг, robots = noindex). В мобильном режиме 390×844: кнопка формы заканчивается на 533 px — видна без прокрутки; без галочки — ошибка, запросов нет; с галочкой — одна заявка `+77071234567`, `landing_form`; ошибка сервера — текст и повтор, повтор успешен; `fbq`: `ViewContent` один раз, `Lead` один раз; `dataLayer`: `form_in_view`, `scroll_25/50/75/100` по одному разу, `form_validation_error`, `form_submit_error`, `form_submit_success` с `form: landing`. `grep` по `dist/index.html` и чанку `LandingPage-*.js` — нет `wa.me`, `tel:`, `WhatsApp`; в DOM и `document.body.innerText` страницы — тоже нет, ссылок на странице нет вообще. (Общий бандл `index-*.js` эти строки содержит — это код основного сайта, на `/landing` он скачивается, но не показывается.) С настоящим ID пикселя не проверялось — вместо `fbq` стояла заглушка.

### Ветка `cloudflare-workers` — переезд с Pages на Workers (влита в `main`)
Cloudflare создал проект `avkzclaude` как Worker, а `wrangler.toml` был под Pages (`pages_build_output_dir`), поэтому `wrangler deploy` не находил ассеты.
- `wrangler.toml` переписан под Workers: `main = "worker/index.ts"`, `compatibility_date = "2026-12-01"`, `[assets]`: `directory = "./dist"`, `binding = "ASSETS"`, `not_found_handling = "single-page-application"`, `html_handling = "none"`, `run_worker_first = ["/api/*"]`. `pages_build_output_dir` убран. В комментариях — команды сборки/деплоя, переменные сборки `VITE_*` (Settings → Build → Variables) и секреты `AMOCRM_*` (Settings → Variables and Secrets).
- `functions/api/submit-lead.ts` → **`worker/index.ts`** (через `git mv`, папка `functions/` удалена). `export default { fetch(request, env) }`: путь `/api/submit-lead` → обработчик заявок, всё остальное → `env.ASSETS.fetch(request)`. Логика заявок та же: только POST (иначе 405), 400 на битый JSON, honeypot `website`, нормализация телефона к `+7XXXXXXXXXX`, 422 без имени или 10 цифр, dry-run без `AMOCRM_SUBDOMAIN`/`AMOCRM_ACCESS_TOKEN`, сделка через `/api/v4/leads/complex` + примечание, поля `AMOCRM_CF_*`, IP из `CF-Connecting-IP`. Изменился только текст подсказки в ответе dry-run («…in the Cloudflare Worker…»). Типы описаны в файле (`Env` с `ASSETS: { fetch: typeof fetch }`), новых зависимостей нет.
- **Почему `html_handling = "none"`:** со значением по умолчанию правило `/landing /index.html 200` из `public/_redirects` превращалось в редирект 307 на `/landing/`, а правило `/landing/ /index.html 200` wrangler отбрасывал как «бесконечный цикл». С `none` оба правила валидны и `/landing`, `/landing/` отвечают 200.
- `README.md`, `.env.example` — описаны под Workers.
- Проверено 6.12.2026: `npm run build` без ошибок, `tsc --strict` для `worker/index.ts` без ошибок. `npx wrangler dev` (wrangler 4.171.0), curl на `http://127.0.0.1:8787`: `GET /`, `/landing`, `/landing/`, `/index.html`, неизвестный путь — 200 `text/html` (index.html); `POST /api/submit-lead` с `+77071234567` и «8 707 123 45 67» — 200 `{ok:true, mode:"dry-run"}`, в логе телефон `+77071234567`; `GET /api/submit-lead` — 405; без телефона — 422; без имени — 422; битый JSON — 400; honeypot — 200 `accepted`. Заголовки: `/assets/*.js` — `Cache-Control: public, max-age=31536000, immutable`; PDF — `application/pdf`, `max-age=86400`; `/` — `max-age=0, must-revalidate`. wrangler применил 2 правила `_headers` и 2 правила `_redirects`. В браузере через wrangler `/landing` отрисовалась (форма, `noindex`), заявка из страницы ушла в dry-run. На настоящем Cloudflare не проверялось — деплой не запускался.

### Страница /privacy и ссылки на политику (ветки `privacy-text` + `privacy-page`, влиты в `main`)
- `src/data/privacyPolicy.ts` (ветка `privacy-text`) — текст политики RU и KZ, **утверждён юристом, менять только по согласованию с ним**. На странице выводится слово в слово (проверено: все 24 фрагмента каждого языка есть в тексте страницы).
- `src/components/PrivacyPage.tsx` — страница `/privacy` и `/privacy/` (как `/landing`: проверка `pathname` в `App.tsx`, отдельный ленивый чанк ~11 КБ). Заголовок, разделы (подзаголовок, абзацы, маркированный список — в том порядке, в каком они записаны в файле), внизу дата редакции. Шапка с логотипом и переключателем RU/KZ, ссылка «На главную» / «Басты бетке». Заголовок вкладки — «Политика обработки персональных данных | Apple Village». Индексируется (тега `noindex` нет).
- `public/_redirects` — добавлены `/privacy /index.html 200` и `/privacy/ /index.html 200`.
- `src/utils/lang.ts` (новый) — общий выбор языка `useLang()` для основного сайта, `/landing` и `/privacy`: хранится в `localStorage.avLang`, поэтому политика, открытая из формы в новой вкладке, показывается на том же языке; `?lang=ru|kz` в адресе имеет приоритет. **Изменение поведения:** основной сайт теперь запоминает выбранный язык между визитами (раньше всегда открывался на RU).
- `ConsentCheckbox` — новые пропсы `linkText` (и `linkHref`, по умолчанию `/privacy`): текст согласия «Согласен на обработку персональных данных (политика)» / «Дербес деректерді өңдеуге келісемін (саясат)», слово в скобках — ссылка, `target="_blank" rel="noopener"`. Ссылка внутри `<label>` по стандарту HTML не переключает галочку — проверено кликом во всех трёх формах. Галочка по-прежнему отмечена по умолчанию.
- `translations.ts`: `location.consentLink`, `footer.privacyLink`, `privacy.backHome`; в KZ «жеке деректерді» заменено на «дербес деректерді» (как в законе); удалён `location.privacyNote` («Нажимая кнопку, вы соглашаетесь…») — текст убран из-под кнопок основной формы и попапа.
- `Footer.tsx` — ссылка «Политика обработки персональных данных» / «Дербес деректерді өңдеу саясаты» рядом с дисклеймером; на `/landing` — такая же маленькая ссылка внизу страницы (это документ, не способ связи).
- Проверено 6.12.2026: `npm run build` без ошибок; `dist/index.html`, чанки `LandingPage-*.js` и `PrivacyPage-*.js` — без `wa.me`, `tel:`, `WhatsApp`. В `npm run dev` на 390×844: `/privacy` и `/privacy/` открываются, читаются без горизонтальной прокрутки, RU/KZ переключается, язык передаётся на `/landing`; во всех трёх формах ссылка в скобках ведёт на `/privacy` с `target="_blank"`, клик по ней не снимает галочку (ни одного клика по чекбоксу); на `/landing` в DOM нет `wa.me`, `tel:`, «WhatsApp», ссылки только на `/privacy`. Ограничение проверки: встроенный браузер Claude открывает `target="_blank"` в той же вкладке, поэтому открытие именно новой вкладки проверено по атрибутам, а не глазами.

### Попап поверх видео и клавиатура на Android (ветка `popup-video-fix`, влита в `main`)
Баг на Android Chrome: в открытом попапе «Скидка 10 000 000 ₸» просвечивал плеер YouTube Shorts из «Видеотура», а при открытой клавиатуре заголовок попапа налезал на картинку.
- `InfrastructureSection.tsx` — iframe YouTube заменён на заглушку `VideoTourPlayer`: постер `https://i.ytimg.com/vi/<id>/hqdefault.jpg` (`loading="lazy"`, `object-cover`, тот же контейнер 9:16 `#video-tour-player`) и круглая кнопка Play по центру. iframe создаётся только после клика (`autoplay=1&rel=0&modestbranding=1&playsinline=1`), событие `video_tour_play` (`video_id`). Заодно скрипты YouTube больше не грузятся, пока видео не запустили.
- `LeadPopup.tsx`:
  - у подложки убран `backdrop-blur`, фон `#0B0F0D/80`;
  - окно — отдельный слой: `isolation: isolate`, `transform: translateZ(0)` (в `index.css` анимация `offer-pop` теперь заканчивается на `translateZ(0)`, а не на `none`, иначе она перебивала бы этот transform);
  - `busy()`: попап не показывается, пока в `#video-tour-player` есть iframe (видео запущено) или блок видео занимает экран (то же правило 20–80 % высоты, что и для формы `#viewing`); проверка повторяется каждые 8 с;
  - клавиатура на телефоне: `visualViewport.height < 0.75 × «полная» высота` → абзац `offerText` скрыт, шапка компактнее (меньше отступы и заголовок 26 px в одну строку), окно не выше `visualViewport.height − 8px` и прокручивается внутри, подложка занимает ровно видимую область (окно стоит над клавиатурой и на iOS). Поле при фокусе прокручивается в центр (`scrollIntoView({block:'center'})`, через 300 мс — после появления клавиатуры). **Отличие от формулировки задачи:** «полная» высота — это наибольший `window.innerHeight`, замеченный с открытия попапа (сбрасывается при повороте экрана), а не текущий: с `interactive-widget=resizes-content` Android Chrome уменьшает `innerHeight` вместе с клавиатурой, и сравнение с текущим никогда бы не сработало.
- `index.html` — `<meta name="viewport" content="width=device-width, initial-scale=1.0, interactive-widget=resizes-content">`.
- Проверено 6.12.2026: `npm run build` без ошибок; `dist/index.html` и чанк `LandingPage-*.js` без `wa.me`, `tel:`, `WhatsApp`, в DOM `/landing` тоже нет. В `npm run dev` на 390×844: вместо iframe постер с Play (картинка загрузилась, пропорции 9:16), после клика iframe с нужным `src` и событие `video_tour_play`; при запущенном видео попап за 40 с не открылся; попап поверх блока видео — в трёх точках окна верхний элемент принадлежит попапу, `backdrop-filter: none`, `isolation: isolate`. Клавиатура имитировалась уменьшением высоты окна до 480 и 400 px (портрет): абзац скрыт, шапка компактная, окно 392 px при видимых 400, прокручивается, поля имени и телефона видны после фокуса, галочка согласия и кнопка отправки доступны. **На настоящем Android Chrome не проверялось** — эмулятор не воспроизводит баг просвечивания слоёв и настоящую клавиатуру; проверить на телефоне после деплоя.

### Только лид-форма: убраны звонок и WhatsApp (ветка `lead-form-only`, влита в `main`)
Решение заказчика: на основном сайте единственный способ связи — форма заявки. Номера телефона, ссылок `tel:` и `wa.me`, слова «WhatsApp» на сайте больше нет; все кнопки связи ведут к форме `#viewing`.
- **Общее действие кнопок** (`App.tsx`, `scrollToViewingForm(context, comment?)`): плавная прокрутка так, чтобы поле имени было в середине экрана (подарок и заголовок формы видны выше), после окончания прокрутки (`scrollend`, запасной таймер 2 с) — фокус в поле имени; если по пути догрузились картинки и форма уехала, она возвращается в середину. Каждый клик заново открывает форму, даже если перед этим заявка уже отправлена (вместо «Спасибо» снова поля). Если передан `comment`, он подставляется в поле комментария и уходит в amoCRM примечанием к сделке, как и раньше.
- `StickyActionBar` — одна кнопка «Оставить заявку» / «Өтінім қалдыру» (`data-track` `sticky_bar_request`, контекст `sticky_bar_form`). Кнопки «Позвонить» и WhatsApp удалены.
- `Header` — номер телефона (десктоп) и кнопка с номером в мобильном меню заменены кнопкой «Оставить заявку» с прежними `data-track` (`header_phone_click`, `mobile_menu_phone_click`), контексты `header_form`, `mobile_menu_form`. Кнопка «Записаться на просмотр» рядом осталась.
- `HeroSection`, `Plan3DViewer` — кнопок звонка и WhatsApp в них не было; не менялись (только импорт типа `Lang`).
- `FloorplansSection` — «Обсудить в WhatsApp» → «Узнать цену этой планировки» / «Осы жоспарлаудың бағасын білу» (`data-track` `floorplan_price`, контекст `floorplan_price_<id>_form`), в комментарий: «Хочу узнать цену планировки «Хамам»» (на KZ — по-казахски).
- `CalculatorSection` — «Отправить расчёт в WhatsApp» → «Получить расчёт у менеджера» / «Есепті менеджерден алу» (`data-track` `calc_manager`, контекст `calculator_manager_form`), в комментарий: «Расчёт рассрочки 0%: 120 млн ₸, ПВ 30% (…), …» или «Расчёт ипотеки: …». Поле `comment` в `sendLead` и форме уже было — добавлять не пришлось.
- `LocationAndFormSection` — убраны кнопка с номером у ссылок на карты, кнопка WhatsApp после успешной отправки и в сообщении об ошибке. Ошибка теперь: «Не удалось отправить заявку. Проверьте интернет и нажмите кнопку ещё раз — мы перезвоним, как только её получим.» Адрес городка, карта, ссылки на 2ГИС и Яндекс Карты остались.
- `Footer` — убраны телефон и WhatsApp; на их месте «Адрес городка» с адресом. E-mail, Instagram и отдельного адреса офиса продаж на сайте не было и нет — нужны данные от заказчика. PDF и ссылка на политику на месте.
- Подпись поля «Телефон или WhatsApp» → «Телефон» (RU и KZ, основная форма и попап — у них общий текст). В тексте о 100% оплате «напишите в WhatsApp» → «менеджер перезвонит» / «менеджер хабарласып».
- Удалены: `FloatingWhatsApp.tsx` (в `App.tsx` уже не подключался), `WhatsAppIcon.tsx`, `src/utils/whatsapp.ts` (`BOOKLET_URL`, `BOOKLET_FILENAME` и тип `Lang` перенесены в `src/utils/site.ts`), стили `.btn-wa`, ключи переводов `floatingWa`, `stickyBar.call/whatsapp/whatsappAria`, `location.whatsappFallback`, `footer.salesOffice`, `floorplans.ctaWhatsApp`, `calculator.ctaWhatsAppCalc`. Новые ключи: `nav.request`, `floorplans.ctaPrice`, `calculator.ctaManager`.
- `worker/index.ts` — в dry-run (без ключей amoCRM) в лог пишется ещё и `comment`, чтобы было видно, что придёт в примечание.
- **Что осталось с номером:** PDF-буклет `public/Apple-Village-Presentation.pdf` содержит номер телефона (файл не менялся); `grep` находит `whatsapp` только в комментарии `LandingPage.tsx` («нет WhatsApp»). В собранном `index-*.js` есть `tel:!0` — это список типов полей внутри React, не ссылка.
- **Цели в Метрике:** события `whatsapp_*`, `location_phone_click`, `footer_phone_click`, `sticky_bar_phone_click` больше не приходят; новые — `floorplan_price`, `calc_manager`. `header_phone_click` и `mobile_menu_phone_click` теперь означают «Оставить заявку» в шапке.
- Проверено 6.12.2026: `grep -riE "wa\.me|tel:|whatsapp|777 ?586"` по `src` и `index.html` — только комментарий; `npx tsc -b` и `npm run build` без ошибок. На собранном сайте в `npx wrangler dev` (dry-run, ключей amoCRM нет) на 390×844: ссылок `wa.me`/`tel:` в DOM нет, в тексте страницы нет «WhatsApp» и номера; нижняя панель — одна кнопка на всю ширину; нижняя кнопка, кнопка мобильного меню, «Узнать цену этой планировки» (две разные планировки), «Получить расчёт у менеджера» — прокрутка к форме, поле имени в середине экрана (399–445 px), фокус в нём; то же при искусственном сдвиге страницы на 700 px во время прокрутки. Отправлены тестовые заявки: из калькулятора (RU и KZ) и из планировки — в логе воркера `buttonContext` `calculator_manager_form` / `floorplan_price_four-bedrooms_form` и `comment` с расчётом / названием планировки. На 1280×800: «Оставить заявку» в шапке после отправленной заявки снова открывает форму с фокусом. KZ-тексты кнопок проверены. `/landing` не изменился.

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
  - `VITE_FB_PIXEL_ID` — Meta (Facebook) Pixel, только цифры (подставляется при сборке);
  - `VITE_FLATRIS_CID` — ID клиента Flatris (подставляется при сборке);
  - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` — использовались генпланом, сейчас не нужны.
- Деплои делались **с локальной сборки через CLI**, чтобы не тратить минуты сборки Netlify:
  `netlify deploy --prod --no-build --dir=dist --functions=netlify/functions --message "..."`.
  Сейчас опубликован деплой коммита `05c1090`.
- **Аккаунт исчерпал кредиты**: Netlify отвечает `Account credit usage exceeded - new deploys are blocked until credits are added`. Коммиты `56da67a` и новее на Netlify не выложены.

## 2а. Cloudflare Workers (проект `avkzclaude`)

- Проект в Cloudflare создан как **Worker** и собирается из `main` (по словам заказчика; из этой сессии деплой не запускался, состояние проекта в Cloudflare не проверялось).
- Настройки сборки (Workers & Pages → avkzclaude → Settings → Build): build command `npm run build`, deploy command `npx wrangler deploy`. Всё остальное берётся из `wrangler.toml`.
- **Переменные сборки** (Settings → Build → Variables): `NODE_VERSION=20`, `VITE_YM_ID`, `VITE_GA_ID`, `VITE_FB_PIXEL_ID` (Meta Pixel), `VITE_FLATRIS_CID` (Flatris). Подставляются при сборке: после изменения нужна новая сборка.
- **Секреты Worker** (Settings → Variables and Secrets или `npx wrangler secret put NAME`): `AMOCRM_SUBDOMAIN`, `AMOCRM_ACCESS_TOKEN`, при желании `AMOCRM_PIPELINE_ID`, `AMOCRM_STATUS_ID`, `AMOCRM_CF_*`. Без первых двух заявки только пишутся в лог (dry-run).
- Маршрутизация: `/api/*` сначала идёт в `worker/index.ts` (`run_worker_first`); остальные пути отдаёт `[assets]` из `dist/` с SPA-фолбэком на `index.html` (поэтому работают `/landing` и любые пути). `public/_headers` и `public/_redirects` попадают в `dist/` и применяются.
- Логи dry-run-заявок: Workers & Pages → avkzclaude → Logs (Real-time / Observability).

## 3. GitHub Pages (временное превью)

- **https://svltanovv.github.io/avkzclaude/** — ветка `gh-pages`, в ней только собранный сайт (коммит `3a7ee32`).
- Собирается отдельно с `base=/avkzclaude/` в папку `dist-gh` (см. команды ниже).
- **Форма заявки на Pages не работает**: на GitHub Pages нет серверных функций (ни Netlify, ни Cloudflare). Посетитель увидит сообщение об ошибке (превью собрано до отказа от WhatsApp, там ещё старая кнопка).

## 4. Что не работает или не доделано

1. **Заявки не доходят до amoCRM**: в Netlify нет переменных `AMOCRM_*`, функция принимает заявку, отвечает «ok» и только пишет её в лог функции (dry-run). Посетитель видит «успешно отправлено». Нужно задать переменные (scope: Functions) и проверить реальной заявкой.
2. **Netlify заблокирован по кредитам** — новые деплои не проходят. После пуша в `main` автосборка тоже упрётся в этот лимит.
3. На GitHub Pages не работает форма (см. выше).
4. Метрика, GA4, Meta Pixel и Flatris не настроены (нет `VITE_YM_ID`, `VITE_GA_ID`, `VITE_FB_PIXEL_ID`, `VITE_FLATRIS_CID`) — события `trackEvent` никуда не уходят. Переменные `VITE_*` подставляются при сборке.
5. ~~Остатки генплана~~ — удалены в ветке `polish` (`1354ff7`).
6. В `translations.ts` и `src/data/floorplans.ts` остались неиспользуемые тексты (легенда планировок, экспликация, описание и преимущества вариантов, кнопка PDF у планировок) — можно почистить.
7. Телефон: единственный неоднозначный случай — если человек без «+» наберёт «7 777 123 45 67» по одной цифре, поле покажет «777 712 34 56» (11-я цифра не влезет). С «+», с 8, вставкой или без кода — всё правильно.
8. Скрипт, генерирующий `locationMapData.ts` из OpenStreetMap, не сохранён в репозитории.
9. Сборка предупреждает о чанке > 500 КБ (three.js уже грузится лениво, основной бандл можно ещё дробить).
10. Ветка `3d-plans` на GitHub осталась, хотя уже слита.
11. Cloudflare Workers: секреты `AMOCRM_*` и переменные `VITE_*` не заданы (насколько известно), Worker не проверен на настоящем Cloudflare (только `wrangler dev` локально). После деплоя отправить одну тестовую заявку и проверить логи / amoCRM.
12. В `main` функции Netlify больше нет: если Netlify соберёт `main` (автосборка включена, но сейчас блокируется кредитами), форма заявок там работать не будет. Рабочий хостинг — Cloudflare Workers (раздел 2а); Netlify-сайт стоит отключить от репозитория или удалить, когда Cloudflare заработает. `netlify.toml` и пакет `@netlify/functions` тогда тоже удалить.
13. ~~Текст «Нажимая кнопку, вы соглашаетесь…» под кнопками~~ — убран, согласие даёт галочка со ссылкой на /privacy.

14. `/landing` скачивает и код основного сайта (`index-*.js`, ~136 КБ gzip), потому что переключение сделано в `App.tsx`, как просили. Для скорости рекламной страницы основной сайт можно тоже вынести в отдельный чанк (тогда на `/` добавится один короткий запрос).
15. ~~«169 м²» в `index.html`~~ — исправлено (`db7488c`): meta description и og:description теперь «157 м² + терраса 32 м²».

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

Сайт вместе с обработчиком заявок в рантайме Cloudflare локально (скачает wrangler):

```bash
npm run build
npx wrangler dev      # сайт + /api/submit-lead на http://localhost:8787
# секреты для локального теста — в файл .dev.vars (он в .gitignore): AMOCRM_SUBDOMAIN=… и т. д.
```

Деплой на Cloudflare вручную (обычно не нужен — Cloudflare сам собирает `main`):

```bash
npm run build
npx wrangler deploy
```

Деплой на Netlify с локальной сборки (только для `main`, после пополнения кредитов):

```bash
npm run build
netlify deploy --prod --no-build --dir=dist --functions=netlify/functions --message "описание"
```

Функция Netlify из репозитория удалена, `netlify dev` для заявок больше не подходит — используйте `npx wrangler dev`.

## 7. События аналитики (для целей в Яндекс Метрике и GA4)

Все события идут через `trackEvent` в `window.dataLayer`, в Метрику (`reachGoal`, если задан `VITE_YM_ID`) и в GA4 (`gtag('event')`, если задан `VITE_GA_ID`). Цели в Метрике заводить типа «JavaScript-событие» с этими идентификаторами.

**Заявки (главные цели)**
- `form_submit_success` — заявка принята сервером; параметр `form`: `viewing_request` (основная форма), `offer_popup` (попап с подарком), `landing` (/landing). Вместе с ним уходит `fbq('track','Lead')`.
- `form_submit_error` — сервер не принял заявку.
- `form_validation_error` — нажали «Отправить», но не заполнено имя / телефон / нет галочки.

**Только /landing**
- `form_in_view` — форма впервые видна (раз за визит); вместе с ним `fbq('track','ViewContent')`.
- `scroll_25`, `scroll_50`, `scroll_75`, `scroll_100` — глубина прокрутки, каждое раз за визит.
- `landing_form_submit` — нажатие кнопки «Получить консультацию».
- `landing_sticky_to_form` — нажатие нижней кнопки «Оставить заявку».
- `landing_lang_ru`, `landing_lang_kz` — переключение языка.
- `landing_privacy_link` — ссылка на политику внизу страницы.

**Политика /privacy и ссылки на неё**
- `privacy_link_av-consent`, `privacy_link_offer-consent`, `privacy_link_lp-consent` — ссылка «(политика)» в согласии основной формы, попапа и /landing.
- `footer_privacy_link` — ссылка в подвале основного сайта.
- `privacy_lang_ru`, `privacy_lang_kz`, `privacy_back_home`, `privacy_logo_home` — действия на странице /privacy.

**Основной сайт: видео**
- `video_tour_play` — нажатие Play в «Видеотуре» (`video_id`).

**Основной сайт: попап**
- `offer_popup_shown` (`via`: `timer` / `exit_intent`), `offer_popup_closed`, `offer_popup_submit`.

**Основной сайт: клики (`data-track`, событие = идентификатор)**
- Заявки и просмотр (все открывают форму): `header_book_viewing`, `hero_book_viewing`, `mobile_menu_book_viewing`, `floorplan_book_viewing`, `video_tour_book_viewing`, `sticky_bar_request`, `form_viewing_submit`, `calc_request_schedule`.
- «Оставить заявку» в шапке и мобильном меню (бывшие кнопки телефона, идентификаторы прежние): `header_phone_click`, `mobile_menu_phone_click`.
- С комментарием в заявке: `floorplan_price` (цена планировки), `calc_manager` (расчёт у менеджера).
- Звонка и WhatsApp на сайте нет (с ветки `lead-form-only`): события `whatsapp_*`, `location_phone_click`, `footer_phone_click`, `sticky_bar_phone_click` больше не приходят.
- PDF: `pdf_download_hero`, `pdf_download_footer`.
- Прочее: `hero_choose_plan`, `header_logo_click`, `nav_*`, `mobile_nav_*`, `lang_switch_ru`, `lang_switch_kz`, `location_open_yandex_maps`, `video_tour_scroll_to_video`, `floorplan_tab_*`, `floorplan_toggle_pins`, `house3d_level_*`, `house3d_walls_*`, `constructive_tab_*`, `constructive_orbit_*`, `calc_mode_installment`, `calc_mode_mortgage`, `calc_dp_*`, `calc_freq_*`, `calc_rate_change`, `calc_term_mortgage_change`.

**Meta Pixel** (если задан `VITE_FB_PIXEL_ID`): `PageView` на каждой странице, `ViewContent` на /landing, `Lead` после любой успешной заявки.
