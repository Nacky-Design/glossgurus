# GG-02.1 — обязательный Stage-0 Sitemap Preflight v1.0

**Статус:** READY / CONTROLLED CHECK / BEFORE CODE EDITS  
**Дата:** 2026-12-15  
**Назначение:** сначала проверить IA v0.3 на соответствие реальному `main`, затем выполнять строго GG-02.1. Это **не новый Discovery** и **не разрешение собирать десять страниц**.

## Источники

1. **Нормативная карта:** `docs/archives/GG-02/corrected-architecture-v0.3/02_SITEMAP_AND_TEMPLATES.md` в ветке `docs/gg-architecture`.
2. **Подробная маршрутизация:** `docs/archives/GG-02/IA-v0.2/01_SITEMAP_V02.md` (исторический Draft, использовать только как трассировку).
3. **Десять UX-модулей:** `docs/archives/GG-02/corrected-architecture-v0.3/07_TEN_SERVICE_BLUEPRINTS.md`.
4. **Реальность кода:** `main:content/services-candidate.json`, `src/main.js`, `src/quote.js`, `vite.config.js`, `index.html`, `ui-kit/index.html`.
5. **Версия Антона:** `webrelevant-dot/glossgurus` только READ-ONLY (для двух маршрутов PPF и тонировки), если доступна.

## Карта путей, установленная исследованием v0.3

| serviceId | Смысл / страница | Плановый route | Статус в нашей версии `main` | Статус в версии Антона |
|---|---|---|---|---|
| `body-wrap` | Защита кузова PPF | `/uslugi/okleyka-kuzova/` | planned / не отдельный route | реализован |
| `restyle` | Изменение внешнего вида / винил | `/uslugi/izmenenie-vneshnego-vida/` | planned | planned |
| `tint` | Тонировка стёкол | `/uslugi/tonirovka-stekol/` | planned | реализован |
| `glass-protection` | Бронирование стёкол | `/uslugi/bronirovanie-stekol/` | planned | planned |
| `wash` | Детейлинг-мойка | `/uslugi/detejling-mojka/` | planned | planned |
| `interior-clean` | Химчистка салона | `/uslugi/himchistka-salona/` | planned | planned |
| `polish` | Полировка | `/uslugi/polirovka/` | planned | planned |
| `interior-film` | Оклейка салона | `/uslugi/okleyka-salona/` | planned | planned |
| `dechrome` | Антихром | `/uslugi/antihrom/` | planned | planned |
| `care` | Детейлинг-уход | `/uslugi/detejling-uhod/` | planned | planned |

**Важно:** все десять `path_is_live=false` в каталоге нашего `main` — ожидаемо, а не ошибка. В версии Антона две routed страницы из десяти. Префлайт не должен считать их уже готовыми в нашем проекте.

## Дополнительные маршруты / статусы

- `/` — главная (актуальный наш арт-дирекшн). Hero CTA в будущий общий квиз и выбор услуги — целевые сценарии; текущий код может быть временным вариантом.
- `/podbor/` — проектный fullscreen route общего квиза, **не реализовать в GG-02.1**.
- `/uslugi/` — отдельный каталог под вопросом; список из 10 услуг уже есть на главной. Не добавлять новый каталог на GG-02.1.
- `/raboty/`, `/o-studii/`, `/kontakty/` — отдельные страницы OPTIONAL; соответствующие секции на главной.
- `/politika-konfidentsialnosti/` и 404 — функциональные требования для будущего запуска; не создавать в рамках foundational pilot без отдельного разрешения.
- Винил остаётся под `/uslugi/izmenenie-vneshnego-vida/`; переименование slug на `/okleyka-vinilom/` не согласовано.
- Прайс: только информативные reference суммы. Тарифный движок и реальная заявка вне текущего подэтапа.

## Preflight checklist (PASS / GAP-EXPECTED / BLOCKED / NOT VERIFIED)

- **S01:** существует ровно 10 уникальных IDs из таблицы; проверить `main:content/services-candidate.json`.
- **S02:** все service IDs сопоставлены с одним стабильным candidate route; проверить конфликты slug.
- **S03:** `body-wrap` (PPF) и `restyle` (винил) остаются разделены; цветной PPF не превращается в декоративный винил.
- **S04:** PPF и tinting live **только в версии Антона**; не приписывать их нашему `main`.
- **S05:** Hero → глобальный квиз, страница услуги → сразу открытый локальный модуль — **целевая IA**, но нынешний Stage 02.1 не строит их.
- **S06:** общий `OrderDraft` является будущим shared-state contract; подэтап строит только изолированный domain foundation.
- **S07:** просмотр/preview не добавляет услугу; выбор без настройки не создаёт дефолтный коммерческий пакет.
- **S08:** не создавать отдельные конкурирующие формы, не считать публичные цены персональным тарифом.
- **S09:** сравнить реальную главную, её CTA/услуги и действующие якоря с плановыми маршрутами; пометить различия как planned (не исправлять автоматически).
- **S10:** записи и UX-антипаттерны `UX_REFERENCE_REVIEW_v0_1.md` признаны «НЕ копировать», включая автодобавление графита/20% и ошибки staged/committed.
- **S11:** неизменность текущего Hero, логотипа, галереи и доступность прежних handler'ов для пилота.
- **S12:** создать `docs/engineering/GG02_1_SITEMAP_PREFLIGHT_REPORT.md` **в feature-ветке**, с исходными SHA, таблицей PASS/GAP-EXPECTED/BLOCKED и перечнем расхождений.

### Когда останавливать работу

**HARD STOP до изменения кода** при: несовпадении 10 IDs/URL с актуальным источником без объяснимой миграции; попытке создать новую IA/сайт вместо foundational pilot; изменении `main` после зафиксированного baseline без reconcile; повреждённом/недоступном обязательном источнике; уже изменённой сторонней ветке, которую предлагается перезаписать.

**Не блокирует foundational pilot:** восемь ещё не созданных service routes; кандидатный `/podbor/`; отдельная страница `/uslugi/` не утверждена; коммерческая матрица/AI/backend открыты. Такие пункты обозначить `GAP-EXPECTED`, не «FAIL».

После успешного префлайта **продолжать только GG-02.1**: один CTA, один селектор, одно поле, дизайн-токены/общие primitives и изолированный OrderDraft + тесты.

## Формат результата для пользователя

- Ссылка на ветку `gg-02/ui-kit-v1` и preflight report;
- точный `main` baseline SHA и проверенный docs SHA;
- 12 статусов + список различий реальности/плана;
- подтверждение «массовое создание страниц запрещено»;
- затем отдельный отчёт по GG-02.1, без автоматического merge/deploy/Stage Exit.
