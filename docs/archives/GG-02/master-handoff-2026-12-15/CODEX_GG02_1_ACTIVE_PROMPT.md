# ONE ACTIVE PROMPT / Codex / GG-02.1
> Этот файл — единственный актуальный стартовый промпт пакета. Все прочие `CODEX_*` в Archive — исторические.

Ты работаешь над GlossGurus. Главный репозиторий `Nacky-Design/glossgurus`, base main SHA `bd71440266995d39f4c0295554b55f18dc5c7304` (перед началом проверь не изменился ли). Репозиторий Антона `webrelevant-dot/glossgurus` — READ-ONLY reference. Рабочая ветка новая: `gg-02/ui-kit-v1`. Не писать в main. Задача только GG-02.1: реальная общая UI-система.

ОБЯЗАТЕЛЬНО прочитай в приложенном архиве: `README_START_HERE.md`; `01_Project_Control/DECISION_REGISTER.md`; `03_Design_System/DESIGN_CONTRACT_MASTER.md`; `06_Next_Stage/GG02_1_STAGE_START.md`; `06_Next_Stage/QA_GATES.md`; `09_Live_Kit_Candidate/docs/CODEX_INTEGRATION.md`; `09_Live_Kit_Candidate/styles/tokens.css` и `09_Live_Kit_Candidate/index.html`.

**Шрифт:** наша гарнитура Unbounded Variable в крупных заголовках (`--display-weight` 670 базовое значение в нашем `site.css`), Inter Variable для интерфейса. Старые UI-Kit примеры на Inter 300 — ошибка. **Оригинальный логотип** `08_Assets/Client/Logo.svg`; не создавать другой текстовый знак. **Никаких кикеров** в публичных секциях.

Порядок:
1. Проверь рабочее дерево Git, Node dependencies и текущую Vite-сборку; сохрани SHA/screenshot baseline.
2. Сравни kit styles с живыми `styles/design-tokens.css`, `styles/site.css`, `styles/kit.css`; составь migration matrix.
3. Настрой один production source of truth для токенов и шрифтов, адаптер алиасов для существующего CSS. Не потеряй композиции 100vw/full-bleed.
4. Реализуй общие базовые Button variants, TextLink, Tabs/Choice, Field, Focus/Validation и их UI-kit примеры не как отдельный CSS-макет, а с теми же исходниками что production.
5. Проведи ограниченный pilot migration: один CTA, один service selector, одно поле ввода. Поведение сохранить; проверить все состояния.
6. Покажи реальную `.../ui-kit/` страницу и основной сайт на 320/375/390/430/1440/1920, keyboard/reduced motion. Сними фото/скриншоты. В отчёте укажи все изменённые файлы и rollback план.
7. Заверши PR/веткой и остановись перед merge, запроси явную приёмку.

**Стоп-ограничения:** никакого переносa Антона целиком; никакой замены утверждённого видео Антона; никакой интеграции upload/AI/CRM в этой задаче; не переименовывать услуги и не изменять прайс/контакты. Новые локальные hardcoded font, gap, color, radius, duration запрещены без токенов. Браузерный тест обязателен, отсутствие теста не выдавать за успех.

Deliverables: реализация ветки, URL превью, migration matrix, QA table и скриншоты, список оставшихся конфликтов, report `GG02_1_IMPLEMENTATION_REPORT.md`, статус `CANDIDATE / REVIEW REQUIRED`.
