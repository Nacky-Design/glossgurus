# GG-IA-01 — Карта сайта / v0.1

## Основное дерево (концептуально согласованная структура)

```text
/
├─ Hero (утверждённое видео Антона; CTA «Рассчитать стоимость»)
├─ Что хотите сделать с автомобилем? (4 маркетинговых направления)
├─ Все услуги (10 направлений; фильтр; переходы в страницы)
├─ Наши работы (галерея / drag / свайп)
├─ Как работаем / о студии / доверие (порядок уточняется)
└─ Контакты / карта / заявка

/uslugi/                      [NEW / отдельный индекс — предложение, MVP может вести к #selection]
├─ okleyka-kuzova/            [LIVE в Anton; PPF, НЕ винил]
├─ izmenenie-vneshnego-vida/  [PLANNED; виниловая оклейка, уточнить каноническое имя/URL]
├─ tonirovka-stekol/         [LIVE в Anton]
├─ bronirovanie-stekol/
├─ detejling-mojka/
├─ himchistka-salona/
├─ polirovka/
├─ okleyka-salona/
├─ antihrom/
└─ detejling-uhod/

/podbor/                      [PLANNED; единый общий квиз с контекстом, собственный маршрут]

/raboty/                      [OPTIONAL phase 2; сначала галерея на главной]
/raboty/:slug/                [OPTIONAL; если есть реальные подробные кейсы]
/o-studii/                    [OPTIONAL; пока секция главной]
/kontakty/                    [OPTIONAL; пока секция главной]
/politika-konfidentsialnosti/ [REQUIRED BY RELEASE subject to applicable legal review]
/soglasie-na-obrabotku/       [LEGAL REVIEW; не обязательно отдельный URL]
/404                          [служебная]
```

## Отдельные страницы услуг (source routes)

| ID | Страница | Запланированный путь по JSON Антона | Статус | Специализированный инструмент |
|---|---|---|---|---|
| `body-wrap` | Защита кузова (PPF) | `/uslugi/okleyka-kuzova/` | LIVE | CoverageZoneSelector, PackageSelector |
| `restyle` | Виниловая оклейка / изменение внешнего вида | `/uslugi/izmenenie-vneshnego-vida/` | PLANNED | VinylWorkbench, PhotoUpload, FinishSelect, Swatch, BeforeAfter |
| `tint` | Тонировка стёкол | `/uslugi/tonirovka-stekol/` | LIVE | TintSimulator, BeforeAfter, LightModeSelector |
| `glass-protection` | Бронирование стёкол | `/uslugi/bronirovanie-stekol/` | PLANNED | AreaSelector, EstimateRequest |
| `wash` | Детейлинг и комплексная мойка | `/uslugi/detejling-mojka/` | PLANNED | PackageSelector, EstimateRequest |
| `interior-clean` | Химчистка салона | `/uslugi/himchistka-salona/` | PLANNED | InteriorAreaSelector, EstimateRequest |
| `polish` | Полировка | `/uslugi/polirovka/` | PLANNED | FinishOrPackageSelector, EstimateRequest |
| `interior-film` | Оклейка салона | `/uslugi/okleyka-salona/` | PLANNED | InteriorFilmAreaSelector, EstimateRequest |
| `dechrome` | Антихром | `/uslugi/antihrom/` | PLANNED | TrimSelector, FinishSelect |
| `care` | Детейлинг-уход | `/uslugi/detejling-uhod/` | PLANNED | CarePackageSelector, EstimateRequest |

## Рекомендация по MVP
- На главной оставляем 10 карточек каталога и кликабельные направления. На `/uslugi/` отдельный индекс добавляем только при необходимости SEO/фильтров — **не создавать дублирующий каталог без пользы**.
- Каждое из 10 направлений получает собственный URL и общий шаблон страницы; уникальные интерактивы в единой сетке.
- Главный квиз имеет свой маршрут `/podbor/`, но из Hero может открываться визуально как полноэкранный overlay с поддержкой истории и deep-link.
- Переходы со страниц услуг НЕ заставляют повторно выбирать услугу.
- `body-wrap` vs `restyle`: разные коммерческие продукты. Не использовать «защиту кузова» как синоним виниловой оклейки.

## Спорные адреса / решаем на GG-02.0
1. Винил: `/uslugi/izmenenie-vneshnego-vida/` уже заложен в JSON Антона, но UX-название — «Оклейка винилом». Вариант `/uslugi/okleyka-vinilom/` возможен; выбор один, старый путь при необходимости — редирект.
2. PPF: `okleyka-kuzova` технически работает, но визуально и терминологически отличить от винила; возможный новый канонический путь — отдельное решение и редирект.
3. `wash` и `care` пересекаются по содержанию; контентное разграничение обязательно до массовой генерации страниц.
4. `dechrome` — самостоятельная страница + дополнительная опция внутри винилового конструктора; один ID и одна система расчёта.
5. `/raboty/`, `/o-studii/`, `/kontakty/` пока не объявляем готовыми страницами — это опции расширения.
