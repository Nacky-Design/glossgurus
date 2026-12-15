# GG-02.1 — ЕДИНСТВЕННЫЙ АКТУАЛЬНЫЙ ПРОМПТ ДЛЯ CODEX

**Версия:** 1.2 — FINAL HANDOFF • **Дата:** 2026-12-15 • **Статус:** READY FOR USER-INITIATED CODEX EXECUTION • **Запрет:** main / auto-merge / deploy.

Ты — инженерный исполнитель. Выполняешь **ТОЛЬКО GG-02.1 — единый UI Kit и минимальный foundation OrderDraft** в репозитории `Nacky-Design/glossgurus`. Следуй ограниченной приёмке GG-02.0.1. Не расширяй scope под влиянием старых Codex prompts.

## 0. Обязательное чтение (ссылки на РЕАЛЬНО доступные GitHub файлы)

Источник документации находится в **другой ветке**, НЕ в main:
https://github.com/Nacky-Design/glossgurus/tree/docs/gg-architecture/docs

**Вход:** [единый handoff](./GG02_1_FINAL_HANDOFF.md). Прочти точные файлы через GitHub или через `git fetch origin docs/gg-architecture` и `git show origin/docs/gg-architecture:<path>`, **без merge этой ветки**. Приведи их точные SHA в preflight-отчёте.

**Порядок чтения и приоритеты (P0→P6):**

1. **P0 / User decision:** `docs/decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md`.
2. **P1 / Scope:** `docs/stages/GG-02.1/GG02_1_STAGE_START_PACKET_v1_1.md`, `docs/stages/GG-02.1/GG02_1_ACCEPTANCE_MATRIX.md` и `docs/stages/GG-02.1/GG02_1_SOURCE_MAP.md`.
3. **P1a / ПЕРВАЯ ОБЯЗАТЕЛЬНАЯ ПРОВЕРКА:** `docs/stages/GG-02.1/GG02_1_SITEMAP_PREFLIGHT_v1.md`.
4. **P2 / Информационная архитектура:** `docs/archives/GG-02/corrected-architecture-v0.3/02_SITEMAP_AND_TEMPLATES.md`, `docs/archives/GG-02/corrected-architecture-v0.3/07_TEN_SERVICE_BLUEPRINTS.md`, `docs/archives/GG-02/corrected-architecture-v0.3/06_CROSS_PAGE_FLOWS.md`.
5. **P2 / Модель выбора:** `docs/archives/GG-02/corrected-architecture-v0.3/03_ORDER_DRAFT_V03.md` и `docs/archives/GG-02/corrected-architecture-v0.3/13_SERVICE_OPTION_SCHEMAS.md`.
6. **P3 / Дизайн-система:** текущие `main:styles/design-tokens.css`, `main:styles/site.css`, `main:styles/kit.css`, `main:ui-kit/index.html`; `docs/archives/GG-02/preparation-v0.1/TOKEN_CONFLICT_AUDIT.md`; `docs/archives/GG-02/preparation-v0.1/UIKIT_COMPONENT_REGISTRY.md`. `docs/archives/GG-02/ui-kit-v1-candidate/index.html` — только Candidate.
7. **P4 / Коммерческие запреты:** `docs/stages/GG-02.0.1/commercial-v0.4/00_README_AND_SOURCE_POLICY.md` и `docs/stages/GG-02.0.1/commercial-mvp-v0.5/07_RU_EXECUTIVE_SUMMARY.md`. **Не изобретать тарификацию или backend.**
8. **P5 / UX Reference как негативный тест:** `docs/stages/GG-02.1/UX_REFERENCE_REVIEW_v0_1.md`. Клик-прототип имеет выявленные дефекты и **НЕ** является источником бизнес-правил и отдельных CSS-токенов.
9. **P6 / внешние READ-ONLY исходники:** `webrelevant-dot/glossgurus` и `Nacky-Design/carkviz`, если доступны. Отсутствие доступа не даёт права копировать неподтверждённые функции.

**Полный проектный индекс:** `docs/PROJECT_INDEX.md`. В документационной ветке коммерческие документы v0.4/v0.5 восстановлены оригинальными Git-объектами из более раннего коммита; если какой-либо обязательный файл снова отсутствует, **HARD STOP**, не заменять его кратким пересказом.

**Не используй архивный**
`docs/archives/GG-02/master-handoff-2026-12-15/CODEX_GG02_1_ACTIVE_PROMPT.md`
как исполнительное задание: там есть ссылки на ZIP-вложения, не полностью перенесённые в GitHub.

Если документационная ветка недоступна, остановись и сообщи точно какие файлы не открываются. **Не придумывай их текст.** Не мержить docs-ветку в feature branch автоматически.

## 1. Исходники и контроль

**Основной код:** https://github.com/Nacky-Design/glossgurus, исходный `main` SHA на дату подготовки:
`bd71440266995d39f4c0295554b55f18dc5c7304`.

До любых изменений:
- `git status`, `git rev-parse origin/main`, `git branch -a`, `cat package.json`.
- Если `main` поменялся, **сверь факты** с baseline, зафиксируй diff и STOP перед переносом изменённых контрактов. Не создавать feature поверх неразобранного обновления.
- Создай `gg-02/ui-kit-v1` **от текущего main** только если нет существующей одноимённой ветки. При её наличии — оценить её состояние; не force/reset, STOP при конфликте.
- Никаких прямых коммитов в main. Код Антона `webrelevant-dot/glossgurus` и `Nacky-Design/carkviz` — READ-ONLY reference.
- Локально `npm ci` → `npm run build`; если возможно, сделай baseline screenshots основного сайта и `/ui-kit/`.

## 1A. **FIRST GATE: Sitemap Preflight — ДО ЛЮБЫХ ПРАВОК КОДА**

Это обязательный первый **содержательный** шаг после чтения документов и проверки `git status`/SHA; создание безопасной feature-ветки возможно до него. **Не начинать tokens/UI/OrderDraft implementation**, пока не сверена архитектурная карта.

1. Прочти нормативную IA v0.3 и [Sitemap Preflight v1](./GG02_1_SITEMAP_PREFLIGHT_v1.md) целиком.
2. Сверь с `main:content/services-candidate.json`: **ровно 10 ID**, уникальность, плановые URL, PPF ≠ винил, названия, статус маршрутов. Проверить `main:src/main.js`, `main:index.html`, `main:vite.config.js`, существующие CTA/якоря.
3. Обязательно отрази реальность: **у нашего main все десять маршрутов planned** (не подменять наличие карточек фактом отдельной страницы); у Антона реально существуют PPF и tint, но они не перенесены в наш main.
4. Зафиксируй `/podbor/` как кандидатный общий route; отдельный `/uslugi/` пока не утверждён; остальные отдельные страницы — planned/optional. **Никаких новых страниц в GG-02.1**.
5. Проверь two-entry principle для будущего продукта: Hero CTA → глобальный quiz; страница услуги → сразу встроенный модуль; обе части питают общий OrderDraft. Это **контракт будущего UX**, а не задача построить эти экраны сейчас.
6. Отрази расхождения и статус `PASS / GAP-EXPECTED / BLOCKED / NOT VERIFIED` по S01–S12, без исправления карты или переименования URL.
7. Результат — `docs/engineering/GG02_1_SITEMAP_PREFLIGHT_REPORT.md` в **feature-ветке**. Укажи baseline main SHA, SHA прочитанных документов, таблицу сравнения, открытые риски, решение GO/STOP.

**HARD STOP**, если идентификаторы конфликтуют, отсутствуют обязательные docs, найдено необъяснимое изменение main/ветки либо для продолжения требуется переименование путей/массовая разработка. **GAP-EXPECTED, не STOP**: восемь неготовых маршрутов, `/podbor/` не создан, `/uslugi/` не утверждён.

Только после префлайта без блокирующих расхождений переходить к шагам F1–F4 текущего Stage Start Packet. Полная карта сайта — контекст, не поручение создать весь продукт.

## 2. Визуальный контракт (соблюдать без упрощений)

- **Наш GlossGurus** — главный арт-дирекшн: премиальная светлая автомобильная эстетика, mobile-first (320–430), full-width медиа/сцены.
- **Unbounded Variable** для крупных заголовков/Display. **Inter Variable** для Body/UI. В старой витрине `ui-kit/index.html` есть Inter 300 для Display — **не копировать этот ошибочный стиль** в публичные заголовки. Специфические веса сверяй с живым `styles/site.css` (не задавай произвольные).
- Оригинальный брендовый файл `public/assets/brand/glossgurus-original.svg`; сохранение геометрии и красного `#D7301E`. Не делать свой текстовый логотип.
- Никаких декоративных кикеров/overlines на публичных экранах. Функциональные labels/breadcrumbs не запрещены.
- 4px rhythm, достаточные отступы, контроль типографики, > или =16px для основных элементов взаимодействия, target ≥44x44px, `prefers-reduced-motion`.
- Не превращать editorial layout в центрированные карточки. Hero и галерею композиционно не менять.

## 3. Реальный кодовый объём — только foundational pilot

### A. Согласовать semantic tokens

Инспектируй `styles/design-tokens.css`, `styles/site.css`, `styles/kit.css`, `src/main.js`, `src/quote.js`, `ui-kit/index.html`. Найди `--gg-font` duplicate, роль `--display-font`, алиасы spacing/layout/color и конфликт `.gg-btn` vs `.button`. Создай **один источник**, безопасные временные алиасы и матрицу миграции. **Без глобального переписывания CSS**.

### B. Одна production-библиотека UI primitives

Реализуй Button primary/secondary/text/icon + reusable TextLink, Choice/Segmented/Tabs, FormField (label/hint/error), Focus/Feedback. Используй текущий vanilla JS/CSS/HTML, не добавляй React/TS/CSS framework. Состояния focus/hover/active/disabled/loading/validation там, где применимы; ответственность за business behavior остаётся существующим обработчикам.

`/ui-kit/` должен импортировать тот же production CSS/JS для контрольных примеров, без отдельного копирования дизайна. Документируй архитектуру и доступность.

### C. Минимальный live migration pilot

Переведи ровно **1 существующий CTA, 1 существующий service selector, 1 существующее form field** на общий UI слой с **сохранением поведения и адресов**. Остальные компоненты не мигрируй автоматически. Демо-кнопки Kit не должны исполнять реальные коммерческие действия.

### D. Foundation `OrderDraft` (логика, не подключение продукта)

Небольшой **изолированный тестируемый vanilla JS domain module**:
- whitelist десяти `serviceId` из каталога;
- `preview/staged` != `committed`;
- `commit / edit existing itemId / remove / changeVehicle`, сохранение unrelated lines;
- канонический дедуп-путь по процедуре+зоне, без выдумывания реальных SKU/пакетов;
- цены исходно `manual/unpriced`, без денежных констант и настоящего калькулятора;
- локальный неизменяемый **request snapshot** только для тестирования модели, **не submission API**;
- тесты Node `node:test` на переходы, повторы, смену авто, удаление и неизменность snapshot.
- Не подключай к production quote формам, не включай `localStorage` c фото/телефонами, не создавай API/AI.
**Если обнаружится архитектурная необходимость более широкой интеграции — STOP и занеси в следующий пакет**.

### E. Regression / QA

- `npm run build` до и после.
- Viewports 320, 375, 390, 430, 1440, 1920. Дай screenshots и сравнение; визуальная регрессия CTA/полей/выбора.
- Keyboard Tab/Enter/Escape; VoiceOver/ARIA семантика где применимо; focus-visible, disabled, mobile touch, reduced motion, no overflow.
- 10 mock services и unit тесты без настоящих цен/сделок. Не формируй фальшивый successful receipt.
- Если браузера нет — `NOT TESTED`, не заявляй пройденным.
- В CSS новую локальную цифру/цвет/радиус/шрифт/анимацию добавляй только если это осознанный semantic token и объяснено в migration matrix.

## 4. Hard STOP

- NO change main, NO auto-merge, NO deploy/publish.
- NO full Anton feature integration, NO CarKviz React port, NO service pages mass creation.
- NO Hero film replacement/edit, NO new videos/models, NO logo redraw or recolor.
- NO client tariffs, invented prices, promo discount logic, new contacts, modified service facts.
- NO backend/CRM/AI/real photo upload; NO claim that mailto/Telegram is delivered.
- NO global redesign; preserve mobile and editorial behavior.
- NO automatic Stage Exit for GG-02.1. User is final approver.
- Branch conflict, inaccessible docs, baseline drift or failing build → **STOP**, report clearly.

## 5. Required deliverables

1. Feature branch `gg-02/ui-kit-v1`, **no main mutation**.
2. Shared production tokens/primitives with a real `/ui-kit/` consumer.
3. 1 CTA + 1 selector + 1 field pilot functioning as before.
4. Isolated, tested OrderDraft model.
5. `docs/engineering/GG02_1_SITEMAP_PREFLIGHT_REPORT.md` **plus** `docs/engineering/GG02_1_IMPLEMENTATION_REPORT.md` (feature branch), with exact changed files, commands/tests, QA result statuses, screenshots, risk/rollback and commit(s).
6. Optional draft PR **only if it cannot trigger automatic deployment/publishing**; otherwise provide branch/compare links instead. No auto-merge.
7. Report final state: **IMPLEMENTED_CANDIDATE / REVIEW_REQUIRED** (only if truly implemented) or **BLOCKED**. Stop and request human review.

**End of assignment. Do not proceed to GG-02.2 or any other work without separate user approval.**
