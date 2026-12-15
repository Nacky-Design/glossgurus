# GlossGurus — индекс архива документов

**Дата снимка:** 2026-12-15  
**Ветка:** `docs/gg-architecture` (отдельно от рабочего `main`)  
**Текущая контрольная точка:** GG-02.0.1 — **APPROVED FOR ENGINEERING PROTOTYPE ONLY**; GG-02.1 — **STAGE START READY, NOT IMPLEMENTED**.  
**Репозиторий публичный:** содержимое этой ветки общедоступно.

## GG-02.1 — ЕДИНЫЙ FINAL HANDOFF ДЛЯ CODEX (АКТУАЛЬНО)

- **[Начать здесь — GG02_1_FINAL_HANDOFF.md](./stages/GG-02.1/GG02_1_FINAL_HANDOFF.md)**.
- **[Единственный исполняемый промпт Codex v1.2](./stages/GG-02.1/CODEX_GG02_1_CANONICAL_PROMPT.md)**.
- **[Первый обязательный контроль: Sitemap Preflight v1](./stages/GG-02.1/GG02_1_SITEMAP_PREFLIGHT_v1.md)**.
- **[Stage Start Packet v1.1](./stages/GG-02.1/GG02_1_STAGE_START_PACKET_v1_1.md)** и **[приёмка](./stages/GG-02.1/GG02_1_ACCEPTANCE_MATRIX.md)**.

**Исполняемый объём:** проверить существующую карту сайта v0.3 и реальные 10 service IDs, затем *только* production UI Kit tokens/primitives + пилот 1 CTA/1 selector/1 field + изолированный тестируемый OrderDraft. **Никакой реализации 10 страниц / квиза / backend / AI / тарифов.** Main без изменений, никакого merge/deploy; остановиться для приёмки GG-02.1.

**Восстановление:** обнаруженный разрыв в предыдущей ветке (ссылки в индексе на отсутствующие commercial-v0.4 и commercial-mvp-v0.5) устранён в финальном Git-дереве переносом оригинальных 16 blobs из коммита \`7f787119f49582b96f5ea9788a920a6aa9089515\`. Сохранена история, содержимое не переписано.

---

## ТЕКУЩЕЕ РЕШЕНИЕ И АКТИВНЫЙ GG-02.1 (15.12.2026)

**[Пользовательская ограниченная приёмка GG-02.0.1](./decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md)**: достаточная архитектурная готовность **к инженерному прототипу**, при неподтверждённых тарифах, backend и AI. Запись документальная, не независимая сертификация DIS Runtime.

**GG-02.1**: [Stage Start Packet v1.1](./stages/GG-02.1/GG02_1_STAGE_START_PACKET_v1_1.md) · [Единственный актуальный Codex prompt](./stages/GG-02.1/CODEX_GG02_1_CANONICAL_PROMPT.md) · [Acceptance Matrix](./stages/GG-02.1/GG02_1_ACCEPTANCE_MATRIX.md) · [Source Map](./stages/GG-02.1/GG02_1_SOURCE_MAP.md).

**Важное:** любые исторические промпты в `archives/` НЕАКТИВНЫ. GG-02.1 разрешено лишь как ограниченную миграцию фундаментальных UI-компонентов и изолированную логику OrderDraft. Только feature branch `gg-02/ui-kit-v1`; не изменять main, не выполнять merge или deploy.

---

## Важно перед использованием

1. **Начинать здесь**, затем [матрица статусов](./STAGE_STATUS.md), затем [последняя архитектура v0.3](./archives/GG-02/corrected-architecture-v0.3/00_START_HERE.md).
2. **Коммит сам по себе не означает Stage Exit.** Отдельное пользовательское решение от 15.12.2026 утверждает **ограниченную архитектурную готовность GG-02.0.1 к прототипу**. Коммерческие тарифы, backend, AI и выпуск в production не утверждены.
3. Папка `archives/` содержит **исторические исходные документы**; в них могут быть более ранние гипотезы, несовместимые с v0.3. Не исполнять старые промпты Codex автоматически.
4. Коммерческие условия и тарифы проверять по актуальным подтверждённым источникам. Реальная загрузка фотографии, AI-визуализация и backend отправки заявки не подтверждены как реализованные в CarKviz.
5. Две отдельные страницы услуг реализованы в версии Антона, остальные восемь описаны в архитектуре; «реализовано» не равно «интегрировано с общим OrderDraft».
6. Публичный репозиторий — **не место для клиентских персональных данных, приватных вложений, токенов, секретов и сырой внутренней переписки**.

## Исследования и этапы

| Пакет | Статус артефакта | Открыть |
|---|---|---|
| GG-00 · Stage Start и конфликты | DRAFT · прежний исследовательский этап | [GG-00](./archives/GG-00/v1/GG-00_STAGE_START_PACKET.md) |
| GG-01 · Сравнение двух репозиториев | DRAFT · проверка источников, не Stage Exit | [GG-01 master](./archives/GG-01/v0.1/GG01_MASTER_v0_1.md) |
| GG-02 · Подготовка UI Kit | CANDIDATE · не внедрён в код сайта | [GG-02 пакет](./archives/GG-02/preparation-v0.1/GG02_START_PACKET.md) |
| GG-02 · UI Kit v1 | CANDIDATE · визуальная витрина | [UI Kit HTML](./archives/GG-02/ui-kit-v1-candidate/index.html) · [standalone preview](./archives/GG-02/ui-kit-v1-candidate/standalone-preview.html) |
| GG-UX-02 · Виниловая оклейка | CANDIDATE · UX-спецификация | [Vinyl spec](./archives/GG-02/vinyl-ux-v0.1/GG_UX_02_Vinyl_Configurator_v0.1.md) |
| GG-02.0 · Sitemap v0.1 | DRAFT · история версии | [Карта](./archives/GG-02/IA-v0.1/SITEMAP_OVERVIEW.html) |
| GG-02.0.1 · Sitemap v0.2 | DRAFT · история версии | [Карта v0.2](./archives/GG-02/IA-v0.2/SITEMAP_REVIEW.html) |
| GG-02.0.1 · Критический UX-аудит | DRAFT · доказательная база | [Аудит](./archives/GG-02/critical-ux-audit-v0.3/05_CRITICAL_REGISTER_AND_GATE.md) · [review](./archives/GG-02/critical-ux-audit-v0.3/REVIEW_BOARD.html) |
| **GG-02.0.1 · Исправленная архитектура v0.3** | **CANDIDATE · НЕ УТВЕРЖДЕНА** | [Обзор](./archives/GG-02/corrected-architecture-v0.3/ARCHITECTURE_REVIEW.html) · [аудит](./archives/GG-02/corrected-architecture-v0.3/09_REPEAT_CRITICAL_AUDIT.md) |
| Исторический Master Handoff | ARCHIVE · частично сохранён; старый план Codex неактивен | [README](./archives/GG-02/master-handoff-2026-12-15/README_START_HERE.md) |

## Актуальные ключевые документы v0.3

- [Карта и шаблоны](./archives/GG-02/corrected-architecture-v0.3/02_SITEMAP_AND_TEMPLATES.md)
- [10 услуг](./archives/GG-02/corrected-architecture-v0.3/07_TEN_SERVICE_BLUEPRINTS.md)
- [Единый OrderDraft](./archives/GG-02/corrected-architecture-v0.3/03_ORDER_DRAFT_V03.md)
- [Дедупликация](./archives/GG-02/corrected-architecture-v0.3/04_PROCEDURES_AND_DEDUPE.md)
- [Смешанный расчёт](./archives/GG-02/corrected-architecture-v0.3/05_PRICING_AND_MIXED_ORDERS.md)
- [Сквозные сценарии](./archives/GG-02/corrected-architecture-v0.3/06_CROSS_PAGE_FLOWS.md)
- [Mobile-first](./archives/GG-02/corrected-architecture-v0.3/08_MOBILE_AND_STATE_MATRIX.md)
- [Клиентские вопросы](./archives/GG-02/corrected-architecture-v0.3/14_CLIENT_CONFIRMATION_MATRIX.md)
- [Stage Gate](./archives/GG-02/corrected-architecture-v0.3/10_DIS_STAGE_GATE.md)

## Источники, которые не подменяются архивом

- [Наш сайт / код](https://github.com/Nacky-Design/glossgurus) — источник арт-дирекшна.
- [Версия Антона](https://github.com/webrelevant-dot/glossgurus) — источник дополнительных функциональных прототипов; доступ зависит от GitHub-пермишенов.
- [CarKviz](https://github.com/Nacky-Design/carkviz) — отдельная реализация React/TypeScript.
- https://glossgurus.ru/ — исходный официальный источник сведений о компании и услугах; актуальные цены дополнительно подтверждать.

## Границы полноты

В этот публичный GitHub-архив сохранены **оригиналы доступных текстовых/HTML-документов и standalone UI Kit**, но **не все бинарные вложения из прежних ZIP** (снимки экрана, GLB, фотографии, вложенные архивы, изображения и ресурсы многофайлового UI Kit). Исходные ZIP-файлы остались отдельно в чате; этот архив не объявляется побайтовой копией всех прежних ZIP. Из документов GG-00 исключён файл переписки `ANTON_QUESTIONS.md`, GG-01 — `ANTON_TWO_QUESTIONS.txt`. Полная документация Master Handoff из внутреннего ZIP здесь также не полностью перенесена: опубликованы только доступные как отдельные файлы материалы.

**Текущий режим:** разрешена подготовка и передача ограниченного задания GG-02.1 в Codex в отдельной feature-ветке. Реальный запуск инициирует пользователь; без merge в main, deploy или автоматического Stage Exit GG-02.1.

## Новое исследование: коммерческая архитектура v0.4 (2026-12-15)

**GG-02.0.1 остаётся CANDIDATE / НЕ УТВЕРЖДЁН.** Исследованы все 10 направлений по официальному https://glossgurus.ru/#price, источникам Антона и архитектуре v0.3. Публикация сумм — не подтверждённая тарифная формула и не окончательная цена.

- [Порядок чтения и источники](./stages/GG-02.0.1/commercial-v0.4/00_README_AND_SOURCE_POLICY.md)
- [Коммерческая матрица десяти услуг](./stages/GG-02.0.1/commercial-v0.4/01_TEN_SERVICE_COMMERCIAL_MATRIX.md)
- [Реестр опубликованных цен / материалов](./stages/GG-02.0.1/commercial-v0.4/02_SOURCE_PRICE_AND_MATERIAL_REGISTER.md)
- [Процедуры и пакеты](./stages/GG-02.0.1/commercial-v0.4/03_PACKAGE_AND_PROCEDURE_CONTRACT.md)
- [Расчёт, смешанный заказ и статусы цены](./stages/GG-02.0.1/commercial-v0.4/04_PRICE_RULES_AND_MIXED_QUOTES.md)
- [Совместимость и дедупликация](./stages/GG-02.0.1/commercial-v0.4/05_COMPATIBILITY_DEDUPLICATION.md)
- [Повторный критический аудит / DIS Gate](./stages/GG-02.0.1/commercial-v0.4/06_CRITICAL_REVIEW_AND_DIS_GATE.md)

**Выявленный блокер:** опубликованные примеры матовой и цветной антигравийной оклейки нельзя использовать как тариф декоративного винила без подтверждения технологии и материала. **Нельзя запускать автоматический расчёт без согласованной коммерческой модели**. В этом коммите изменяется только документация в отдельной ветке; Codex не разрешён.

## GG-02.0.1 — коммерческий MVP и архитектура расчёта v0.5 (15.12.2026)

**CANDIDATE / NOT APPROVED / OPEN.** Сравнены три модели: полностью ручной расчёт мастером (A), частичный автоматический (B) и гибридный процесс обработки заявки (C). **Рекомендация для обсуждения:** C как архитектура, при этом первый релиз может иметь полностью ручной расчёт (A) и подтверждаемое получение заявки. Тарифы включаются по одной проверенной процедуре после коммерческой валидации.

- [Рекомендация на русском](./stages/GG-02.0.1/commercial-mvp-v0.5/07_RU_EXECUTIVE_SUMMARY.md)
- [Интерактивная обзорная доска](./stages/GG-02.0.1/commercial-mvp-v0.5/MVP_DECISION_BOARD.html)
- [Сравнение A/B/C](./stages/GG-02.0.1/commercial-mvp-v0.5/01_THREE_MODELS_DECISION_MATRIX.md)
- [Сквозные UX и mobile-first](./stages/GG-02.0.1/commercial-mvp-v0.5/02_END_TO_END_UX_AND_MOBILE.md)
- [Правила достоверности цены](./stages/GG-02.0.1/commercial-mvp-v0.5/03_PRICE_TRUST_ENGINE.md)
- [Работа мастера, приём и квитанция](./stages/GG-02.0.1/commercial-mvp-v0.5/04_MASTER_CASE_AND_RECEIPTS.md)
- [Контракты данных и фазы](./stages/GG-02.0.1/commercial-mvp-v0.5/05_DATA_CONTRACT_AND_PHASES.md)
- [Критический аудит и DIS Gate](./stages/GG-02.0.1/commercial-mvp-v0.5/06_CRITICAL_AUDIT_AND_GATE.md)

**Граница:** коммерческая модель остаётся исследовательской. Отдельное пользовательское решение о допуске инженерного прототипа принято 15.12.2026; оно НЕ утверждает тарифы и НЕ разрешает изменение main или релиз.

## GG-02.1 — интерактивный UX-эталон (Candidate)

[Открыть HTML-референс](./stages/GG-02.1/UX_REFERENCE_CANDIDATE/index.html) · [инструкция и сценарии](./stages/GG-02.1/UX_REFERENCE_CANDIDATE/README.md) · [локальный QA](./stages/GG-02.1/UX_REFERENCE_CANDIDATE/QA.md).

**Статус:** необязательный визуальный/click-through референс, не production, не Stage Exit и не новое задание Codex. Показывает переход Hero → общий квиз, встроенный винил, PPF, тонировку, shared order draft и подготовку текста заявки. Текущее задание GG-02.1 ограничено фундаментальными компонентами и изолированной моделью OrderDraft: **не копировать/интегрировать весь HTML в продукт**. Документационный вариант использует фото из уже публичного исходного репозитория по фиксированному коммиту; полный автономный HTML и исходные изображения доступны в ZIP текущего чата.

## GG-02.1 UX Reference — критическая визуальная и UX-проверка (15.12.2026)

**[Аудит прототипа](./stages/GG-02.1/UX_REFERENCE_REVIEW_v0_1.md)** — REVIEWED / CORRECTIONS REQUIRED / NOT APPROVED AS BEHAVIORAL GOLD STANDARD. Выявлены ошибки глобального квиза и сохранённых настроек, проблемы mobile CTA и keyboard focus. К исполнению по GG-02.1 применяется Stage Start Packet и OrderDraft v0.3, **не копировать** JS справочного HTML. Код и main не изменены.
