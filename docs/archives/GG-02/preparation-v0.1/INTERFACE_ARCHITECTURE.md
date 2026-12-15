# GG-02 / UI architecture & integration boundaries

## 1. Три слоя — не три дизайн-системы

**Foundation:** brand, color, type roles, layout/spacing, accessibility, motion.

**Web components:** Header, ServicesMenu, Button, Link, Card, Gallery, Tabs, PriceTable, FAQ, Form, Modal, Footer.

**Interactive modules:** Tint, Coverage, 3D/Video, CarKviz. Реализация может быть отдельной JS/React, но visual tokens, typography, actions, feedback берутся из Foundation.

## 2. Граница контента и интерфейса

- Сервисная страница создается по одному шаблону, но уникальные интерактивы передаются через configurable demo slot.
- Каталог и цены читаются из данных (`content/services-candidate.json`, `content/landings/*.json`), а не захардкожены в компонентах.
- Цены и условия являются ориентировочными, если в исходных данных указана предварительность. Никакой гарантии фиксированной цены без подтвержденного ruleset.
- На главной и отдельных страницах поддерживаются preselected service/options, но сбор заказа концентрируется в общем продукте.
- Главная визуальная основа — наша версия; новые шаблоны должны выглядеть как продолжение, а не как отдельный сайт.

## 3. Предлагаемый контракт состояния выбора для GG-05 (NOT IMPLEMENTED)

```json
{
  "version": 1,
  "source": "service-page",
  "serviceId": "tint",
  "car": { "make": null, "model": null, "category": null },
  "choices": {
    "tint": { "front": "clear", "rear": "20", "view": "outside", "lighting": "day" },
    "coverage": null
  },
  "estimate": { "status": "unverified", "value": null, "currency": "RUB" }
}
```

Это **предложение по интерфейсному контракту**, а не подтверждение существующей поддержки во всех модулях. До реализации нужно выяснить работающий runtime `car.relevant-ai.ru` и унифицировать обозначения (`tint`, `body-wrap`, зоны, материалы, шкалы).

## 4. UX сценарий (целевая схема)

`Главная / список услуг → страница услуги → локальная демонстрация → CTA «Рассчитать» → fullscreen Configurator → проверка комплектации → ориентировочная стоимость / индивидуальный запрос → контакт → подтверждение`.

Из каталога/hero допускается переход напрямую в конфигуратор с выбранной услугой. Локальный интерактив не обязан считать сумму; его задача — сделать выбор понятным и передать конфигурацию. Если Антон подтвердит иную модель, поправим контракт до GG-05.

## 5. Приоритет первых живых примеров UI Kit

1. Header + mobile menu + service menu.
2. Typography (настоящие H1/H2 из нашей версии и страницы тонировки).
3. Button + link + focus/disabled/hover.
4. Каталог услуг + компактный фильтр и карточки (дизайн согласован на уровне принципа, не финального PNG).
5. Галерея с DRAG-курсором и navigation controls.
6. Таблицы прайса + FAQ + ProcessSteps.
7. Tint simulator + Coverage selector (без изменения внутренних алгоритмов).
8. Quote dialog + inputs.
9. Configurator fullscreen skeleton + состояния из CarKviz с темой GlossGurus (без реального переноса в GG-02).

## 6. Исключения Art Direction

В Hero допускаются специфичные большой display-текст, полноэкранный film/poster и тёмная композиция самого ролика, если это утвержденный контент. У Hero свои постановочные motion-сцены, но навигация, кнопки, типографические роли и доступность общие. На общих страницах декоративные кикеры не используются.
