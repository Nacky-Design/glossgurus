# Источники, проверка и границы утверждений

## Source baseline (GitHub main, 15.12.2026)
- `Nacky-Design/glossgurus`: `bd71440266995d39f4c0295554b55f18dc5c7304` — наша визуальная исходная версия.
- `webrelevant-dot/glossgurus`: `59abeb1eb211d9e9a57525033f0dcab63bafe1cd` — расширение Антона; 2 live страницы услуги.
- `Nacky-Design/carkviz`: `76a656018dfbc73f383608858ca0ce6e818bcbc4` — React/TypeScript конфигуратор с демонстрационными photo/AI/send.

## Точные файлы для доказательств
- `webrelevant-dot/glossgurus/content/services-candidate.json`: 10 serviceId, planned_path, статус страниц и примеры цен (с отметками о ручной проверке коммерческих условий).
- `.../content/landings/body-wrap.json`: пакеты hood/risk-areas/full-body, видимые примерные цены и состав.
- `.../src/coverage.js`: `select('risk-areas')` изначально для preview.
- `.../content/landings/tint.json`: отдельные цены ASWF/LLumar.
- `.../src/tint.js`: варианты clear/70/50/35/20/5; preview день/вечер и вид, отсутствие коммерческого селектора filmBrand в прочитанном модуле.
- `.../src/quote.js`: формирует текст для внешнего Telegram/mailto, не серверный receipt.
- `Nacky-Design/carkviz/src/types/index.ts`: app-state без канонических коммерческих serviceId GlossGurus.
- `.../src/screens/PhotoUploadScreen.tsx`: переход к PhotoCheck вместо реального файлового input.
- `.../src/screens/GenerationScreen.tsx`: локальный 5-секундный таймер, не подтверждённая AI-генерация.
- `.../src/context/AppContext.tsx`: submitForm() валидирует телефон и переводит в Success без серверной доставки.

## Предыдущие точные источники из этого чата
- `GlossGurus_GG02_0_1_Architecture_v0_2/` — архитектура v0.2.
- `GlossGurus_GG02_0_1_Critical_UX_Audit_v0_3/` — дополнительный критический UX-аудит с UX-X01..X20, F01..F10 и мобильными кейсами; на нём основана именно эта корректировка.

## Методология повторной проверки
- Наблюдение: чтение документов и исходного кода.
- Вывод: выявление логической неполноты продукта и потенциальных конфликтов.
- Предложение: v0.3 architecture candidate — ещё НЕ коммерчески подтверждённое требование.
- **Не проводилось:** ручное тестирование всех десяти живых страниц, симуляция реального backend, проверка моделей ценообразования у клиента, замеры производительности или реальные платежи.
