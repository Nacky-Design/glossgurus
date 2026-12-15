# GG-02.1 — Acceptance / QA Matrix v1.1

**Status:** PREPARED / REVIEW REQUIRED. **Не использовать как автоматическую отметку PASS**. Базовая ветка main не изменяется; пользователь отдельно принимает результат инженерного подэтапа.

| ID | Проверка | Требуемое доказательство | Статус сейчас |
|---|---|---|---|
| G01 | Нормативная ветка и чистый baseline | Feature \`gg-02/ui-kit-v1\` от актуального main; diff без изменений чужих репозиториев | NOT TESTED |
| G02 | Build без регрессии | \`npm ci\`, \`npm run build\` до/после; output, факты а не обещания | NOT TESTED |
| G03 | Один источник токенов | Матрица old→new, documented aliases; не две противоположные CSS системы | NOT TESTED |
| G04 | Правильная типографика | Unbounded Variable — крупные заголовки; Inter Variable — body/UI; размеры/веса сравнить с baseline | NOT TESTED |
| G05 | UI Kit = production primitives | Кнопка, таб, поле отображаются из тех же CSS/JS что сайт; не макет-копия | NOT TESTED |
| G06 | Пилот без изменения семантики | 1 CTA, 1 service selector, 1 field работают по прежнему маршруту / с тем же действием | NOT TESTED |
| G07 | Original branding + Hero | SVG из исходника, без перекраски/новой геометрии; hero не поменялся; существующее видео Антона не затрагивать | NOT TESTED |
| G08 | Accessibility | Keyboard, aria, focus-visible, disabled, errors, reduced-motion; target ≥44px | NOT TESTED |
| G09 | Responsive mobile-first | Скриншоты 320/375/390/430/1440/1920; нет overflow, перекрытий кнопки клавиатурой и деградации контента | NOT TESTED |
| G10 | OrderDraft preview vs committed | Unit test — preview/staged не создаёт item; explicit commit создаёт | NOT TESTED |
| G11 | OrderDraft edit/dedupe | Unit test — второй маршрут того же canonical work редактирует существующий itemId | NOT TESTED |
| G12 | OrderDraft removal/vehicle | Unit test — удаление одной работы не удаляет другие; смена авто инвалидирует зависимые price states, без выдуманных сумм | NOT TESTED |
| G13 | No backend/AI/tariff claims | Ни фиктивной отправки/received, ни новых цен, ни AI/photo upload/CRM | NOT TESTED |
| G14 | Source protection | Anton и CarKviz неизменны; публичные цены/контакты/логотип не подменены | NOT TESTED |
| G15 | Report + rollback | Changed file list, migration table, tests with output, screenshots, limitations, rollback; ссылки на commits и PR | NOT TESTED |
| G16 | DIS Stage Stop | Codex остановился без merge/deploy/Stage Exit | NOT TESTED |

## Критерии для GG-02.1 review

- Всё G01–G16 либо PASS, либо явное FAIL/NOT TESTED с обоснованием и планом устранения. Нельзя оформлять непроверенные шаги как PASS.
- **Рекомендованный порог качества арт-дирекшна:** DIS 7/10 минимум, целевой 8/10 — оценка после визуального просмотра; никакой само-приёмки от инструмента.
- При невозможности использовать реальный браузер Codex фиксирует NOT TESTED и предоставляет ручной чеклист, не утверждает адаптивную приёмку.
- Открытые вопросы вне GG-02.1 (10 страниц, настоящие цены, приём заявок, AI фото, React integration) **не являются причиной расширить задачу**.

## Stage Exit

\`IMPLEMENTED_CANDIDATE / USER_REVIEW_REQUIRED\` после завершения разрешённого объёма. Следующий этап только по отдельному решению пользователя.
