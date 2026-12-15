# Источники и границы проверки / GG-02.0.1 additional audit

## Прямо осмотренные артефакты текущего чата
- `GlossGurus_GG02_0_1_Architecture_v0_2/00_READ_ME_FIRST.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/01_SITEMAP_V02.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/02_ALL_10_SERVICE_BLUEPRINTS.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/03_TEMPLATES_AND_PLACEMENT.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/04_ORDER_DRAFT_AND_EVENTS.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/05_CROSS_PAGE_FLOWS.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/06_MOBILE_AND_ACCESSIBILITY.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/07_CONTRADICTIONS_AUDIT.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/08_STAGE_GATE.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/09_EVIDENCE_AND_BASELINES.md`
- `GlossGurus_GG02_0_1_Architecture_v0_2/services.architecture.json`

## GitHub source-of-truth: реальные исходники (прочитаны, НЕ изменялись)
- [Каталог Антона](https://github.com/webrelevant-dot/glossgurus/blob/main/content/services-candidate.json): 10 service IDs, `path_is_live` только у `body-wrap` и `tint`, 4 категории автомобилей, справочные цены.
- [PPF](https://github.com/webrelevant-dot/glossgurus/blob/main/src/coverage.js): стартовый пакет risk-areas, методы выбора и передачи деталей в форму; [контент](https://github.com/webrelevant-dot/glossgurus/blob/main/content/landings/body-wrap.json).
- [Tint JS](https://github.com/webrelevant-dot/glossgurus/blob/main/src/tint.js): shades+просмотр+параметры share; [тарифные колонки](https://github.com/webrelevant-dot/glossgurus/blob/main/content/landings/tint.json) ASWF/LLumar.
- [Форма Антона](https://github.com/webrelevant-dot/glossgurus/blob/main/src/quote.js): формирует сообщение для email/Telegram, не подтверждает server ack.
- [Контейнер страницы](https://github.com/webrelevant-dot/glossgurus/blob/main/src/landing.js), [навигация](https://github.com/webrelevant-dot/glossgurus/blob/main/src/navigation.js).
- [CarKviz типы](https://github.com/Nacky-Design/carkviz/blob/main/src/types/index.ts), [AppContext](https://github.com/Nacky-Design/carkviz/blob/main/src/context/AppContext.tsx), [state helpers](https://github.com/Nacky-Design/carkviz/blob/main/src/utils/stateHelpers.ts).
- [CarKviz загрузка фото](https://github.com/Nacky-Design/carkviz/blob/main/src/screens/PhotoUploadScreen.tsx), [генерация](https://github.com/Nacky-Design/carkviz/blob/main/src/screens/GenerationScreen.tsx), [сводка/заявка](https://github.com/Nacky-Design/carkviz/blob/main/src/screens/MasterFormScreen.tsx).

## Что основано на решении пользователя, а не на наличии реализации
- Оригинальная светлая стилистика GlossGurus, без кикеров, крупная Unbounded + Inter, видео Антона в Hero.
- Inline-конфигуратор на странице каждой услуги; общий fullscreen по CTA из Hero; единый расчет/заявка; отдельные PPF/vinyl направления.

## Чего не утверждаем как проверенного
- **Не тестировались** десять работающих страниц в браузере: восемь ещё не существуют как готовые страницы, две изучены по исходному коду, live preview через веб-просмотр оказался недоступен.
- **Не тестировались** фактические слоты мобильного Safari/visual viewport, загрузка HEIC, drag/scroll, реальная AI обработка и серверные сценарии.
- Не подтверждены коммерческие тарифы, состав всех услуг и доступность всех вариантов материалов в текущем прайсе glossgurus.ru.
- Нет гарантий, что car.relevant-ai.ru и доступный репозиторий `carkviz` — одна и та же опубликованная версия; отдельно перепроверить в технологическом этапе.

## Важно о статусе
Этот комплект — **анализ UX-архитектуры по документам и исходникам**. Он помогает определить ограничения следующего этапа, но не заменяет прототип/регрессионный E2E-тест. DIS Stage Exit не запрашивался и не проводился; GitHub не изменялся.
