# GG-02 / Реестр компонентов и решений

**Статус реестра:** source-backed inventory (не утверждённая реализация).

| Приоритет | Категория | Компонент | Откуда | Что делаем |
|---|---|---|---|---|
| P0 | Foundation | `BrandLogo` | `public/assets/brand/glossgurus-original.svg; templates/header.html` | Сохранить ровно исходную геометрию и цвет; размеры и темная среда — через правила использования |
| P0 | Foundation | `TypeScale` | `styles/design-tokens.css; styles/site.css; styles/hero-film.css` | Роли Display/H1/H2/H3/Body/Utility и responsive specimens |
| P0 | Foundation | `GridAndSpacing` | `styles/design-tokens.css; styles/site.css` | Mobile-first, full-bleed против контейнера, gutter tokens |
| P0 | Controls | `Button` | `styles/site.css .button*; styles/kit.css .gg-btn` | Единая система variants primary/secondary/text/icon, size и states |
| P0 | Controls | `TextLinkAndArrow` | `styles/site.css .text-link; .icon-diagonal` | Единый курсор/стрелка/hover behavior |
| P0 | Controls | `SegmentedTabs` | `src/main.js .service-tabs; src/tint.js .tint-view; ui-kit/index.html .gg-tabs` | Семантический single select; tabs/toggles variants |
| P0 | Content | `ServiceCard` | `src/main.js; styles/site.css .service-card` | Единая карточка; горизонтальные/вертикальные фото в заранее заданных вариантах |
| P0 | Content | `ServiceChooser` | `src/main.js .service-showcase` | Переиспользуемое переключение из 4 направлений и связь со страницей/квизом |
| P0 | Navigation | `GlobalHeader` | `templates/header.html; src/navigation.js` | Один Header на всех URL, меню услуг, телефон и CTA; mobile states |
| P0 | Navigation | `ServiceMegaMenu` | `templates/header.html; styles/service-nav.css` | Accessible states: expanded/collapsed, outside-click, keyboard |
| P1 | Navigation | `Breadcrumbs` | `templates/service.html .crumbs` | Системные breadcrumbs; не декоративный kicker |
| P0 | Navigation | `Footer` | `templates/footer.html; styles/closing.css` | Одна подмена контактов/мессенджеров/рейтингов на всем сайте |
| P0 | Media | `GalleryWithDragCursor` | `src/works-gallery.js; styles/site.css .works-cursor` | DRAG-cursor, arrows, counters, swipe, keyboard + reduced motion |
| P0 | Media | `MediaPlayer` | `src/hero-compare.js; src/works-video.js` | Poster/play/pause/loading/fallback/save-data; утвержденный Hero-film не менять |
| P0 | Service-specific | `TintSimulator` | `uslugi/tonirovka-stekol/index.html; src/tint.js` | Выделить выбор оттенка/ракурса/дня/сравнения; сохранить логику, стили привести в Kit |
| P0 | Service-specific | `BeforeAfterSlider` | `src/tint.js .tint-split; carkviz src/components/BeforeAfterSlider` | Единый interaction pattern; разные входные изображения |
| P0 | Service-specific | `CoveragePackageSelector` | `src/coverage.js; content/landings/body-wrap.json` | Selection state, price estimate, parts list, preselection for quiz |
| P0 | Content | `PriceTable` | `templates/service.html; styles/landing.css .price-table` | Desktop table, mobile scroll/labels, categories and footnotes |
| P1 | Content | `ProcessSteps` | `templates/service.html; styles/closing.css .gg-stages` | Общий шаблон этапов работы |
| P1 | Content | `FAQAccordion` | `templates/service.html details/summary; styles/closing.css` | Native semantics, keyboard focus, open state; no decorative kicker |
| P0 | Form | `QuoteDialog` | `templates/quote.html; src/quote.js` | единый modal shell и fields; не заявлять CRM-прием до подключения |
| P0 | Form | `FormControls` | `templates/quote.html; carkviz src/components/FormField` | TextInput/TextArea/Select/Checkbox/Radio; hint/error/disabled/success/loading |
| P0 | Configurator | `ConfiguratorShell` | `Nacky-Design/carkviz/src/components/AppShell` | общая тема, fullscreen route/overlay shell; интеграция позже (GG-05) |
| P1 | Configurator | `StepIndicator` | `Nacky-Design/carkviz/src/components/StepIndicator` | CSS skin от GlossGurus, mobile variants |
| P1 | Configurator | `ColorSwatchAndFinish` | `Nacky-Design/carkviz/src/components/ColorSwatch; SegmentedControl` | UI harmonization без переноса бизнес-логики в CSS |
| P1 | Configurator | `ConfiguratorSummary` | `Nacky-Design/carkviz/src/components/ConfigurationSummary` | унифицированная сводка заказа; ценовые правила отдельно |
| P1 | Feedback | `ToastAndFeedback` | `Nacky-Design/carkviz/src/components/Toast; src/quote.js .quote-feedback` | стандартные статусы и live regions |
| P2 | Media | `HeroOverlaysAndHotspots` | `src/main.js; src/hero-compare.js; ui-kit/index.html` | стандарт focus/hover/tap без изменения утвержденного видео; декоративные точки не самоцель |

## Что вводим в обязательный Definition of Done каждого компонента

- Макет/DOM-демонстрация в `/ui-kit/`, компонент/стиль один на публичную страницу и Kit.
- Семантика, подпись, клавиатура, pointer/touch/focus, empty/error/disabled/loading, где применимо.
- Responsive на 320/375/390/430/768/1024/1440/1920/2560.
- Происхождение и назначение props/data-атрибутов, контракт события выбора.
- Документированное поведение при `prefers-reduced-motion` и низкой скорости.
- Если внешний модуль на React — отдельно адаптер темизации и событий, а не второй независимый UI Kit.

## Отдельный риск по тонировке

`CarKviz/src/config/content.ts` содержит тонировку как **дополнительную услугу с зонами стёкол**. Антон сделал более глубокий **визуальный симулятор светопропускания, ракурсов и before/after**. Они не равны по функциям. Уточнение Антона — как они связаны; до ответа не удалять ни один инструмент.

## Источники

- https://github.com/Nacky-Design/glossgurus
- https://github.com/webrelevant-dot/glossgurus
- https://github.com/Nacky-Design/carkviz
