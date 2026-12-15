# GlossGurus → Codex — FINAL HANDOFF / GG-02.1

**Статус:** READY FOR USER-INITIATED CODEX / STAGE NOT IMPLEMENTED  
**Дата:** 2026-12-15  
**Текущий Stage:** GG-02.1 — UI Kit Foundation + isolated OrderDraft (без полной интеграции CarKviz).  
**Ветка документации:** `docs/gg-architecture`, публичная. Код не изменён этим документом.  
**Единственная действующая инструкция Codex:** [CODEX_GG02_1_CANONICAL_PROMPT.md](./CODEX_GG02_1_CANONICAL_PROMPT.md).  
**Пакет задач:** [Stage Start Packet v1.1](./GG02_1_STAGE_START_PACKET_v1_1.md).  
**Первая проверка перед правками кода:** [Sitemap Preflight](./GG02_1_SITEMAP_PREFLIGHT_v1.md).

## Что это и что не это

Это единая точка входа и приоритетный маршрут чтения **уже проведённых исследований**. Это не повторный Discovery, не дизайн нового сайта и не команда реализовать все страницы. Все десять услуг и общий конфигуратор передаются как контекст; **фактически разрешённая кодовая работа только GG-02.1**.

Принцип: **весь контекст → проверка карты сайта → фундамент UI Kit → изолированная модель OrderDraft → QA → STOP на человеческую приёмку**.

## Приоритет источников (сверху вниз)

| Приоритет | Документ / источник | Функция |
|---|---|---|
| P0 | [Решение пользователя](../../decisions/GG-DEC-2026-12-15-GG0201-LIMITED-ACCEPTANCE.md) | Утверждена архитектурная готовность только к прототипу; main/merge/deploy запрещены |
| P1 | [Stage Start Packet GG-02.1 v1.1](./GG02_1_STAGE_START_PACKET_v1_1.md) + [единственный активный Codex prompt](./CODEX_GG02_1_CANONICAL_PROMPT.md) | Границы исполняемой работы |
| P1a | [Обязательная карта-префлайт](./GG02_1_SITEMAP_PREFLIGHT_v1.md) + [Acceptance Matrix](./GG02_1_ACCEPTANCE_MATRIX.md) | Контроль перед кодом и после него |
| P2 | [IA v0.3](../../archives/GG-02/corrected-architecture-v0.3/02_SITEMAP_AND_TEMPLATES.md), [10 UX-блюпринтов](../../archives/GG-02/corrected-architecture-v0.3/07_TEN_SERVICE_BLUEPRINTS.md), [OrderDraft v0.3](../../archives/GG-02/corrected-architecture-v0.3/03_ORDER_DRAFT_V03.md), [сквозные переходы](../../archives/GG-02/corrected-architecture-v0.3/06_CROSS_PAGE_FLOWS.md) | Идентификаторы, URL, сценарии, инварианты; НЕ список задач на код для всех страниц |
| P3 | `main` код GlossGurus + [Token Conflict Audit](../../archives/GG-02/preparation-v0.1/TOKEN_CONFLICT_AUDIT.md) + [UI component registry](../../archives/GG-02/preparation-v0.1/UIKIT_COMPONENT_REGISTRY.md) | Настоящие стили и обработчики; не потерять действующее |
| P4 | [Commercial v0.4](../GG-02.0.1/commercial-v0.4/00_README_AND_SOURCE_POLICY.md), [Commercial MVP v0.5](../GG-02.0.1/commercial-mvp-v0.5/00_README_AND_EXECUTIVE_DECISION.md) | Коммерческие запреты: reference ≠ verified tariff, receipt ≠ click |
| P5 | [UI Kit candidate](../../archives/GG-02/ui-kit-v1-candidate/index.html) + [UX Reference audit](./UX_REFERENCE_REVIEW_v0_1.md) | Справочные изображения/антирегрессии, не код для копирования |
| P6 | `webrelevant-dot/glossgurus` и `Nacky-Design/carkviz` | Только read-only функциональные источники; перенос позже |

**При конфликте:** свежая ограниченная приёмка и Stage Start Packet важнее старых исследовательских гипотез; основной сайт `main` определяет текущую композицию, но не отменяет обязательные UX-инварианты архитектуры. Старые `CODEX_*` в `docs/archives/` неактивны.

## Какой именно результат нужен Codex

1. Снять фактологическую карту реального кода; показать, что в `main` 10 категорий, но отдельные страницы пока не реализованы, а в версии Антона реально есть PPF и tint.
2. Создать feature branch от сверенного `main`, без перезаписи других веток. Сначала обязательный **Sitemap Preflight Report**, никакой разработки всех 10 страниц.
3. Канонический UI Kit: production tokens и primitives, Unbounded Variable Display / Inter Variable UI, оригинальный SVG. Витрина и сайт используют **один источник**, не копии.
4. Реальный ограниченный пилот: **ровно один CTA, один выбор услуги, одно поле**, существующие действия сохранены.
5. Изолированная vanilla JS модель `OrderDraft` + unit tests. Не связывать с реальной формой/AI/CRM/прайсом в этом Stage.
6. Отчёт, QA mobile 320/375/390/430 и desktop 1440/1920, rollback, ссылки на ветку. Остановиться перед merge/deploy/Stage Exit.

## Нельзя

- Реализовывать все десять страниц/отдельный `/uslugi/`, `/podbor/`, полноэкранный CarKviz или сервисные инструменты за рамками проверочного пилота.
- Менять Hero, утверждённый клип Антона, лого, галерею, штатные CTA/форму, структуру/содержимое сайта.
- Копировать HTML UX Reference как готовый сайт: в нём выявлены ошибки (автоматический графит/20%, рассинхрон антихрома, staged ≠ committed). Публиковать этот эксперимент нельзя.
- Создавать реальную стоимость из сайта, обрабатывать персональные фото/AI, вводить CRM/backend или подтверждать получение заявки без receipt.
- Менять `main`, делать merge/auto-deploy, force-push, автоматический переход GG-02.2.

## Базовые коммиты на момент составления

- Код `Nacky-Design/glossgurus`, ветка `main`: `bd71440266995d39f4c0295554b55f18dc5c7304`.
- Документация: `docs/gg-architecture` (зафиксировать **актуальный SHA перед запуском**, в индексе этой ветки).
- Исторические оригиналы commercial-v0.4/v0.5 восстановлены из Git commit `7f787119f49582b96f5ea9788a920a6aa9089515` в новом дереве. Их содержимое не переписано.

## Checkpoint

**GG-02.0.1 APPROVED (limited prototype readiness); GG-02.1 READY FOR HANDOFF, NOT IMPLEMENTED.** Окончательный Stage Exit для GG-02.1 только после ревью артефактов и нового пользовательского решения. DIS Runtime read-only не даёт независимого утверждения.
