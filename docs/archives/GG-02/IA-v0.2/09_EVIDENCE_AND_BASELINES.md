# GG-IA-09 — карта источников и оснований

## Зафиксированные GitHub baseline при чтении 15.12.2026
| Репозиторий | Commit SHA ветки main | Роль |
|---|---|---|
| `Nacky-Design/glossgurus` | `bd71440266995d39f4c0295554b55f18dc5c7304` | Визуальный базис и главная |
| `webrelevant-dot/glossgurus` | `59abeb1eb211d9e9a57525033f0dcab63bafe1cd` | Новые страницы и интерактивы |
| `Nacky-Design/carkviz` | `76a656018dfbc73f383608858ca0ce6e818bcbc4` | React/TS компоненты выбора |

### Конкретные файлы доказательств
- Каталог услуг и статус: `webrelevant-dot/glossgurus/content/services-candidate.json` — 10 элементов, только `body-wrap` и `tint` помечены `path_is_live:true`, 4 категории авто и предварительная ценовая политика.
- PPF зоны/прайс: `content/landings/body-wrap.json`, `src/coverage.js`, `uslugi/okleyka-kuzova/index.html`.
- Тонировка: `content/landings/tint.json`, `src/tint.js`, `uslugi/tonirovka-stekol/index.html`.
- Генерация отдельных страниц: `vite.config.js`, `templates/service.html` — Vite MPA с условием `path_is_live`.
- Форма Антона: `src/quote.js`, `templates/quote.html` — подготовка сообщения, не CRM/webhook.
- CarKviz: `src/types/index.ts`, `src/context/AppContext.tsx`, `src/config/content.ts`, `src/screens/PhotoUploadScreen.tsx`, `GenerationScreen.tsx`, `MasterFormScreen.tsx`, `src/utils/stateHelpers.ts`. Признаки демо-upload, 5-секундной генерации и `Success` без сервера находятся в реальном коде.
- Наша версия: `Nacky-Design/glossgurus/index.html`, `src/main.js`, `styles/site.css`, `ui-kit/index.html`.

## Другие переданные материалы
- `GlossGurus_GG02_0_IA_v0_1.zip` — ранняя карта, user flows, CTA и ServiceData кандидат.
- `GG_UX_02_Vinyl_Configurator_v0.1.md` — проработка встроенной мастерской винила.
- `GlossGurus_UI_Kit_v1_Candidate.zip` — отдельный визуальный UI Kit; ещё не внедрён в сайт.
- Скриншоты с комментариями Антона — переданы пользователем; учитывать утверждённое видео, не строить самостоятельный новый Hero.

## Источники фактов vs предложения
- **Факт кода:** текст/ID/пути в JSON, существующие экраны/ветвления, наличие или отсутствие реальных API-вызовов в изученных файлах.
- **Решение пользователя:** раскрытые inline-инструменты на страницах, глобальный quiz из Hero, единая система выбора, исходная типографика Unbounded/Inter, светлая тема, сохранение ролика Антона, отсутствие кикеров.
- **Предложение GG-02.0.1:** 7 новых простых селекторов, typed OrderDraft, scope событий, мобильные композиции и собственный путь `/podbor/` как route-backed fullscreen.
- **Не проверено:** все текущие коммерческие цены на живом glossgurus.ru, работоспособность car.relevant-ai.ru и соответствие точному репозиторию, реальная интеграция заявок, настоящие фото-рендер/AI в действующей версии, лицензии пользовательских материалов.

Любые новые изменения в GitHub после зафиксированных SHA должны приводить к повторной сверке, прежде чем документ использовать как техническую истину.
