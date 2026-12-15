# GG-02.1 · Sitemap Preflight v1

**Решение GO для ограниченного пилота GG-02.1.** Каталог и нормативная карта совпадают по всем десяти парам ID/URL. Расхождения между действующей главной и проектными сценариями описаны ниже.

## Исходное состояние

| Источник | Проверенный коммит |
|---|---|
| GlossGurus `main` | [bd71440266995d39f4c0295554b55f18dc5c7304](https://github.com/Nacky-Design/glossgurus/commit/bd71440266995d39f4c0295554b55f18dc5c7304) |
| GlossGurus `docs/gg-architecture` | [aabc518ac8fe437643fe567798d2f9c6076b81ee](https://github.com/Nacky-Design/glossgurus/tree/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs) |
| `webrelevant-dot/glossgurus`, только чтение | [59abeb1eb211d9e9a57525033f0dcab63bafe1cd](https://github.com/webrelevant-dot/glossgurus/tree/59abeb1eb211d9e9a57525033f0dcab63bafe1cd) |
| `Nacky-Design/carkviz`, только чтение | [76a656018dfbc73f383608858ca0ce6e818bcbc4](https://github.com/Nacky-Design/carkviz/tree/76a656018dfbc73f383608858ca0ce6e818bcbc4) |

Из `main` проверены `content/services-candidate.json`, `index.html`, `src/main.js`, `src/quote.js`, `vite.config.js`, `ui-kit/index.html` и действующие стили. Git подтвердил исходный SHA на удалённой ветке. Одноимённой feature-ветки на origin на момент проверки не было. Чистый worktree `gg-02/ui-kit-v1` создан от указанного SHA. `npm ci --cache /tmp/glossgurus-gg021-npm-cache` установил 16 пакетов по lockfile. Отдельный cache понадобился из-за недоступного для записи стандартного каталога npm. `npm run build` завершился с кодом 0, Vite 7.3.8 собрал `dist/index.html` и `dist/ui-kit/index.html`.

Прочитаны [финальный handoff, Canonical Prompt v1.2, Stage Start Packet v1.1, acceptance matrix, source map и Preflight](https://github.com/Nacky-Design/glossgurus/tree/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1). Объекты обязательных документов зафиксированы ниже. Приоритет определяет [ограниченная приёмка GG-02.0.1](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md).

## Каталог и карта

Node-assertions подтвердили десять уникальных ID, десять уникальных URL, точное совпадение каждой пары с нормативной таблицей и десять значений `path_is_live: false`. В Git-дереве Антона ровно две точки входа `uslugi/*/index.html`.

| ID | Название в main | Согласованный путь | Наш main | Версия Антона |
|---|---|---|---|---|
| body-wrap | Оклейка кузова | `/uslugi/okleyka-kuzova/` | planned | есть PPF route |
| restyle | Изменение внешнего вида | `/uslugi/izmenenie-vneshnego-vida/` | planned | planned |
| tint | Тонировка стекол | `/uslugi/tonirovka-stekol/` | planned | есть route тонировки |
| glass-protection | Бронирование стекол | `/uslugi/bronirovanie-stekol/` | planned | planned |
| wash | Детейлинг и комплексная мойка | `/uslugi/detejling-mojka/` | planned | planned |
| interior-clean | Химчистка салона | `/uslugi/himchistka-salona/` | planned | planned |
| polish | Полировка | `/uslugi/polirovka/` | planned | planned |
| interior-film | Оклейка салона | `/uslugi/okleyka-salona/` | planned | planned |
| dechrome | Антихром | `/uslugi/antihrom/` | planned | planned |
| care | Детейлинг уход | `/uslugi/detejling-uhod/` | planned | planned |

## S01–S12

| ID | Итог | Наблюдение |
|---|---|---|
| S01 | PASS | Ровно десять ID из IA v0.3. |
| S02 | PASS | ID → URL однозначно, конфликтов slug нет. Тексты каталога совпадают по смыслу, написание сохраняем по main. |
| S03 | PASS | `body-wrap` — защита PPF, `restyle` — изменение внешнего вида, в том числе декоративный винил. Цветной PPF остаётся в области защиты. |
| S04 | PASS | У Антона отдельно существуют страницы PPF и тонировки. В main обе услуги представлены карточками и контекстом расчёта на главной. |
| S05 | GAP-EXPECTED | Целевой Hero CTA ведёт в общий квиз, страница услуги сразу открывает локальный модуль. Оба входа относятся к будущему UX. Сейчас Hero открывает диалог расчёта. |
| S06 | GAP-EXPECTED | Проектный общий OrderDraft отсутствует в main. GG-02.1 реализует изолированную модель с тестами. |
| S07 | PASS | Просмотр витрины или активация направления не создаёт позицию заказа. Явное действие открывает существующую форму с контекстом, цены отсутствуют. |
| S08 | PASS | Главная использует один `#quote`, который подготавливает письмо для пользователя. Персональных тарифов нет. |
| S09 | GAP-EXPECTED | Главная, реальные якоря и плановые страницы сверены ниже. |
| S10 | PASS | Из UX Reference учтены негативные случаи. Система не должна автодобавлять графит или 20%, смешивать preview/staged/committed или возвращать удалённый антихром из локального выбора. |
| S11 | PASS | Исходный Hero, оригинальный SVG и галерея установлены по исходному SHA. На базовом коде доступны `#service-pick`, `.service-tabs` и `#quote [name=car]` с существующими обработчиками. Проверка регрессии после пилота относится к отчёту реализации. |
| S12 | PASS | Отчёт зафиксирован в feature-ветке отдельным первым коммитом до изменений кода. |

## Различия с будущей IA

- Vite собирает `/` и `/ui-kit/`. `#services`, `#selection`, `#works` доступны на главной. `#services/<id>` распознаётся для всех десяти услуг и открывает их контекст. `#studio`, `#contacts` и `#quote-section` находятся в немонтируемом шаблоне `#later-sections`. Действующие контакты доступны в шапке и виджете карты.
- Hero, карточки услуг и CTA «Подробнее» используют единственный `#quote`. Форма формирует mailto-черновик. Смена направления переключает таб/контент и варианты в форме, а не создаёт заказ.
- `/podbor/` — кандидатный полноэкранный маршрут. Отдельный `/uslugi/` ожидает решения. `/raboty/`, `/o-studii/`, `/kontakty/` опциональны. Политика конфиденциальности и 404 запланированы к запуску. На этом этапе массовое создание страниц запрещено.
- Реестр коммерческих процедур, составы пакетов, правила совместимости и цены требуют отдельного подтверждения. Статус маршрутов, slug, контактные данные и обработчик формы сохраняются при пилоте.

## Версии прочитанных документов

Git blob SHA из коммита документации выше.

| Документ | Blob SHA |
|---|---|
| [CODEX_GG02_1_CANONICAL_PROMPT.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/CODEX_GG02_1_CANONICAL_PROMPT.md) | `d0ef8d33f84c397b47f123424b97df9f6f9b9b23` |
| [GG02_1_ACCEPTANCE_MATRIX.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/GG02_1_ACCEPTANCE_MATRIX.md) | `ef395a6866a8ffbc96dc7995068fec046bb951c9` |
| [GG02_1_CODEX_LAUNCH_MESSAGE.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/GG02_1_CODEX_LAUNCH_MESSAGE.md) | `5e02b4f34d56fa71a6b7beaff3aa3a646e375dce` |
| [GG02_1_FINAL_HANDOFF.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/GG02_1_FINAL_HANDOFF.md) | `1518ecd27e48a00855b9cb42d386526b79585229` |
| [GG02_1_SITEMAP_PREFLIGHT_v1.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/GG02_1_SITEMAP_PREFLIGHT_v1.md) | `ea3f27df4642f4ebab2fb08d831693fcf6466d43` |
| [GG02_1_SOURCE_MAP.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/GG02_1_SOURCE_MAP.md) | `3cec31fbb8f0eb8cb8ee9b34939870323d698bb0` |
| [GG02_1_STAGE_START_PACKET_v1_1.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/GG02_1_STAGE_START_PACKET_v1_1.md) | `af2df5411465e7c49f6abf2cfcb40bab441dff86` |
| [UX_REFERENCE_REVIEW_v0_1.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.1/UX_REFERENCE_REVIEW_v0_1.md) | `9d455a9acc3a9723cff0d3374bc1ecee50408b52` |
| [PROJECT_INDEX.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/PROJECT_INDEX.md) | `f9eef0bdffedd6018083b973a8e48b1428203751` |
| [GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md) | `6609a01e4ae60b3abd567c2b398384676dd5e94c` |
| [02_SITEMAP_AND_TEMPLATES.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/corrected-architecture-v0.3/02_SITEMAP_AND_TEMPLATES.md) | `2ada2b505a68cd83664680358bb74a2df8749a9e` |
| [03_ORDER_DRAFT_V03.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/corrected-architecture-v0.3/03_ORDER_DRAFT_V03.md) | `56d8a34244cb692dcf8d1ed333490895e122a725` |
| [04_PROCEDURES_AND_DEDUPE.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/corrected-architecture-v0.3/04_PROCEDURES_AND_DEDUPE.md) | `03251073a05bb28e1d6a2b03e6ad01a193cc3ece` |
| [06_CROSS_PAGE_FLOWS.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/corrected-architecture-v0.3/06_CROSS_PAGE_FLOWS.md) | `42eee4fe121ca4ef958fad431d2d95d6670e6dcf` |
| [07_TEN_SERVICE_BLUEPRINTS.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/corrected-architecture-v0.3/07_TEN_SERVICE_BLUEPRINTS.md) | `7522ac9136624f88eb4bc2a5c5f88dc5b6dbdbab` |
| [13_SERVICE_OPTION_SCHEMAS.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/corrected-architecture-v0.3/13_SERVICE_OPTION_SCHEMAS.md) | `339cfccb58ee2bec3fc847c112f27fd682830f15` |
| [01_SITEMAP_V02.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/IA-v0.2/01_SITEMAP_V02.md) | `c497868bfa93091753a7b03c53f0f1ba48063de7` |
| [TOKEN_CONFLICT_AUDIT.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/preparation-v0.1/TOKEN_CONFLICT_AUDIT.md) | `3dae20237caaedfeae88f50c2d338db5d026e70b` |
| [UIKIT_COMPONENT_REGISTRY.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/preparation-v0.1/UIKIT_COMPONENT_REGISTRY.md) | `47634a644f99df98f1711e0cad16e890d0c74383` |
| [index.html](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/ui-kit-v1-candidate/index.html) | `786c675832d5d6622b4ccd8eef1ecea4ed0ac338` |
| [00_README_AND_SOURCE_POLICY.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.0.1/commercial-v0.4/00_README_AND_SOURCE_POLICY.md) | `15be0267d026918959b56146bcc8e61b7d94994f` |
| [07_RU_EXECUTIVE_SUMMARY.md](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/stages/GG-02.0.1/commercial-mvp-v0.5/07_RU_EXECUTIVE_SUMMARY.md) | `743e7b5fa9a1496a0658ae469151def52459c38c` |
