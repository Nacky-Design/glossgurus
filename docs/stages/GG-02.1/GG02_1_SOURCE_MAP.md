# GG-02.1 — карта источников и приоритетов

**Состояние на 2026-12-15.** Извлечено из проверенных файлов. При запуске Codex должен проверить заново.

## Приоритет при противоречии

1. Явное решение пользователя [GG-DEC-2026-12-15](../../decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md) и запреты Stage Start Packet.
2. Текущий \`main\` Nacky-Design/glossgurus — действующая композиция/поведение; сохранять пока отдельно не утверждена новая реализация.
3. [Token Conflict Audit](../../archives/GG-02/preparation-v0.1/TOKEN_CONFLICT_AUDIT.md) и [UI Kit registry](../../archives/GG-02/preparation-v0.1/UIKIT_COMPONENT_REGISTRY.md).
4. [UI Kit v1 candidate](../../archives/GG-02/ui-kit-v1-candidate/index.html) и [standalone preview](../../archives/GG-02/ui-kit-v1-candidate/standalone-preview.html). Это **CANDIDATE**, не готовая независимая библиотека; нельзя копировать весь 1.7MB HTML как рабочий runtime.
5. [Architecture v0.3](../../archives/GG-02/corrected-architecture-v0.3/03_ORDER_DRAFT_V03.md), [option schemas](../../archives/GG-02/corrected-architecture-v0.3/13_SERVICE_OPTION_SCHEMAS.md) и [commercial MVP v0.5](../GG-02.0.1/commercial-mvp-v0.5/07_RU_EXECUTIVE_SUMMARY.md) — **концептуальные контракты**, не production API, не подтверждение тарифов.
6. Антон \`webrelevant-dot/glossgurus\`: две реально существующие routed pages \`/uslugi/tonirovka-stekol/\`, \`/uslugi/okleyka-kuzova/\`, расширенная навигация и Hero-фильм. **READ ONLY**, перенос на другой этап. Существующее утверждённое видео хранится в версии Антона, его не заменять/пересоздавать.
7. \`Nacky-Design/carkviz\`: React/TypeScript концепт процесса; загрузка фото и AI-progress частично имитированы. **READ ONLY**, интеграция на будущих этапах.

## Реальные файлы текущего main

- \`styles/design-tokens.css\`: \`--gg-*\`, дублирование \`--gg-font\`, токены цвета/типографики/отступов/анимации.
- \`styles/site.css\`: текущая публичная стилистика; использует Unbounded Variable для display и Inter для UI; не заменять Inter 300 из старой витрины.
- \`styles/kit.css\`: CSS нынешней \`/ui-kit/\`, визуально расходится с реальным сайтом.
- \`src/main.js\`: главный интерфейс; точка пилота выбора услуги/CTA.
- \`src/quote.js\`: форма, подготовка письма/передача пользователю — **не серверное подтверждение заявки**.
- \`ui-kit/index.html\`: существующая витрина v0.7, токены и демо-переключатели.
- \`public/assets/brand/glossgurus-original.svg\`: точный оригинальный фирменный знак \`#D7301E\`. Не создавать новый SVG/надпись.
- \`package.json\`: Vite, vanilla JS, три runtime dependencies, включая \`@fontsource-variable/inter\` и \`@fontsource-variable/unbounded\`; не добавлять React/TypeScript по умолчанию.

## Конфликт typography

В старом \`ui-kit/index.html\` display примеры на лёгком Inter 300 (как кандидат), что не соответствует позднее утверждённому направлению **Unbounded крупные заголовки, Inter интерфейсы**. Владелец арт-дирекшна выбирает финальные пропорции/веса при review; Codex не должен незаметно заменить рисунок заголовков старым UI Kit.

## Опасность смешения branches

- Документация в \`docs/gg-architecture\`, которой **нет** в рабочем \`main\`. Codex должен прочитать/получить файлы через GitHub или отдельный безопасный \`git show origin/docs/gg-architecture:<path>\` (fetch read-only). **Не мержить docs branch в feature branch автоматически**.
- Feature ветка от main: \`gg-02/ui-kit-v1\` — продуктовые правки; исходная docs branch не становится runtime dependency.
- Код обоих внешних репозиториев считается READ ONLY; при недоступности не воспроизводить их структуру с нуля.

## Историческая документация

\`docs/archives/GG-02/master-handoff-2026-12-15/CODEX_GG02_1_ACTIVE_PROMPT.md\` содержит старый список ZIP-путей. Он архивный и не является действующим. **Единственный актуальный промпт**: [CODEX_GG02_1_CANONICAL_PROMPT.md](./CODEX_GG02_1_CANONICAL_PROMPT.md).
