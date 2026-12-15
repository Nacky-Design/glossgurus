# GG-02.1 — Stage Start Packet v1.1

**Stage:** GG-02.1 — UI Kit Implementation Foundation  
**Дата:** 2026-12-15  
**Статус:** READY_FOR_CODEX_HANDOFF / IMPLEMENTATION_NOT_STARTED  
**Разрешение-основание:** [GG-DEC-2026-12-15](../../decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md) — узкая приёмка GG-02.0.1 для инженерного прототипа.  
**Quality gate:** визуальная/функциональная приёмка пользователем перед следующим шагом, без автопереходов.

## Цель

Сделать **единый действующий источник** базовых UI-компонентов GlossGurus (токены, типографика, кнопка/ссылка, селектор, поле/ошибка, базовые состояния) и минимальный **технический контракт OrderDraft** без подключения тарификации, CarKviz UI, backend и AI. Доказать систему на одном настоящем CTA, одном настоящем выборе услуги и одном настоящем поле формы, сохранив поведение и визуальную композицию.

## Базовые источники и проверяемые SHA

- **Рабочий код:** https://github.com/Nacky-Design/glossgurus — \`main\` baseline при подготовке документа \`bd71440266995d39f4c0295554b55f18dc5c7304\`. Codex обязан заново проверить SHA до начала. Если \`main\` изменился — остановиться для сверки diff, не перетирать свежие изменения.
- **Документы:** https://github.com/Nacky-Design/glossgurus/tree/docs/gg-architecture/docs — ветка \`docs/gg-architecture\`; не делать merge этой ветки в feature branch ради чтения материалов.
- **Исходники Антона:** https://github.com/webrelevant-dot/glossgurus — READ-ONLY reference, может быть private/unavailable; недоступность не даёт разрешения имитировать функции.
- **CarKviz:** https://github.com/Nacky-Design/carkviz — READ-ONLY reference, React/Vite/TypeScript. Не переносить React в наш ванильный JS проект на GG-02.1.
- Текущий GlossGurus \`main\`: Vite 7 / vanilla JS, файлы \`src/main.js\`, \`src/quote.js\`, \`styles/design-tokens.css\`, \`styles/site.css\`, \`styles/kit.css\`, \`ui-kit/index.html\`, \`public/assets/brand/glossgurus-original.svg\`. В \`package.json\` Inter/Unbounded уже установлены.

## Предварительный контроль Stage Start

1. Создать **ветку \`gg-02/ui-kit-v1\` от актуального \`main\`**, если ещё отсутствует. Работать только в этой ветке. При наличии ветки — сначала проверить её состояние и не сбрасывать без согласия.
2. \`git status\` чистый; \`npm ci\`, \`npm run build\`, baseline основных экранов/DOM перед миграцией (если браузер доступен).
3. Прочесть [source map](./GG02_1_SOURCE_MAP.md), настоящий [актуальный Codex prompt](./CODEX_GG02_1_CANONICAL_PROMPT.md) и [acceptance matrix](./GG02_1_ACCEPTANCE_MATRIX.md).
4. Зафиксировать конфликты из [реестра старых UI Kit реализаций](../../archives/GG-02/preparation-v0.1/TOKEN_CONFLICT_AUDIT.md).

## Разрешённый объём — реализуем ТОЛЬКО фундамент

**F1 — Audit + token discipline.** Составить таблицу существующих токенов/алиасов: дубли \`--gg-font\`; \`--gg-*\` против \`--display-font\` / локальных переменных. Канонизировать semantic tokens и добавить совместимые алиасы без массовой смены композиции/размеров. Убедиться, что **Unbounded Variable** используется для крупных заголовков/Display и **Inter Variable** — для body/UI. Не навязывать старый UI Kit v0.7 с Inter 300 вместо утверждённого визуального направления.

**F2 — Одна production-библиотека primitives.** Поддержать Button (primary, secondary, text/icon, disabled/focus/hover/active/loading где применимо), TextLink, Segmented/Tabs or Choice, FormField (label/helper/error), Focus и feedback. Допускается CSS/JS и существующие HTML-шаблоны; **без React/дублирующей дизайн-системы**.

**F3 — Совместное использование на живом сайте и /ui-kit/.** Пилотировать **одну существующую CTA**, **один реальный селектор выбора услуг** и **одно реальное поле**; не менять обработчики, destination и отправку. Витрина \`/ui-kit/\` импортирует production CSS/JS, а не имитирует их копией.

**F4 — OrderDraft foundation (logic only).** Изолированный небольшой vanilla-JS module, минимальный тестируемый контракт:
- список 10 service IDs из архитектуры (не реестр действующих SKU);
- preview/staged не меняет committed;
- явное \`commit\` и \`edit existing itemId\`; не плодить одну и ту же работу из двух точек входа;
- \`remove\` удаляет только одну работу; \`changeVehicle\` инвалидирует зависимые estimates, не трогая выбор остальных;
- priceState у всех исходно \`manual/unpriced\` без числовых сумм;
- \`requestSubmission\` только как локальный концептуальный snapshot; **нет реальной отправки**.
**Не подключать** этот прототип к существующей форме как якобы работающий backend или конфигуратор. Unit tests на инварианты обязательны, предпочтительно Node встроенный test runner без лишних deps.
- Persistence policy (localStorage/sessionStorage), фото/телефон, CRM, API, cross-tab syncing — в out-of-scope; не внедрять без нового решения.

**F5 — Документация и QA.** Migration matrix, визуальная регрессия, тесты и отчёт с проблемами и rollback. Скриншоты с 320/375/390/430 и 1440/1920. Keyboard/focus, reduced motion, hover vs touch, long labels, overflow.

## Жёсткие запреты

- НЕ менять рабочий \`main\`, не проводить auto-merge, не деплоить и не включать публикацию.
- НЕ заменять/перекомпоновывать Hero, **не трогать существующий утверждённый Hero-фильм Антона**, не менять медиа/видео, лого, sticky navigation, галерею и основную пользовательскую механику вне ограниченного пилота.
- НЕ копировать весь сайт Антона; НЕ переписывать CarKviz; НЕ добавлять React, backend/AI/CRM/файловый upload, реальные тарифы/скидки.
- НЕ объявлять отправку успешной — существующий mailto остаётся имитацией/передачей пользователю; не превращать её в \`received\`.
- НЕ менять бизнес-копирайтинг, цены, названия услуг, контакты, официальные логотипы.
- НЕ добавлять кикеры, маскоты, новую фирменную палитру или случайные локальные значения цвета/отступов/весов/анимаций.
- НЕ создавать независимый CSS для UI Kit, отличающийся по форме от живых элементов.
- НЕ показывать фиктивный функционал как production. Если техническая среда блокирует QA или недоступны внешние репозитории, обозначить ограничение и STOP.

## Выходы GG-02.1

1. Ветка \`gg-02/ui-kit-v1\` с ограниченным набором коммитов.
2. Один production-source набор tokens/primitives; реальная страница и UI Kit используют его.
3. Пилот: CTA + service chooser + field на сайте без UX-регрессии.
4. OrderDraft foundation + unit tests без production тарификации.
5. \`docs/engineering/GG02_1_IMPLEMENTATION_REPORT.md\` (в рабочей feature-ветке; **не** путать с утверждённой документацией) с изменёнными файлами, QA, screenshots, risk/rollback, next tasks.
6. Draft PR/ссылка на ветку для ревью. Без автоматического merge/deploy.

## Stage Exit — только после оценки

Проверяются критерии [Acceptance Matrix](./GG02_1_ACCEPTANCE_MATRIX.md); зафиксировать PASS/FAIL/NOT_TESTED по каждому. Статус результата: \`IMPLEMENTED_CANDIDATE / REVIEW_REQUIRED\`. **GG-02.1 не утверждается автоматически.**
