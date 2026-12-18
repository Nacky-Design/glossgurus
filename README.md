# GlossGurus

[Сайт с видео BMW M4](https://nacky-design.github.io/glossgurus/) · [Подбор услуг](https://nacky-design.github.io/glossgurus/podbor/) · [Демо CarKviz](https://nacky-design.github.io/glossgurus/carkviz-demo/) · [Рабочая ветка gg-02/site-build](https://github.com/Nacky-Design/glossgurus/tree/gg-02/site-build)

## Локальный запуск

Из корня проекта в ветке `gg-02/site-build` с Node.js 22.12+ и npm выполните

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

Откройте [главную](http://localhost:3000/) или [подбор](http://localhost:3000/podbor/). Для тестов выполните `node --test`, для обычной сборки — `npm run build`. Команда `npm run build:pages` готовит публикацию в корне [GitHub Pages](https://github.com/Nacky-Design/glossgurus/tree/gh-pages) и переходы со старых адресов.

## Документы и текущая задача

- [Сводка сборки и карта маршрутов](docs/engineering/GLOSSGURUS_SITE_BUILD.md)
- [Полный UI Kit v1](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/archives/GG-02/ui-kit-v1-candidate/standalone-preview.html) · [Индекс документов](https://github.com/Nacky-Design/glossgurus/blob/aabc518ac8fe437643fe567798d2f9c6076b81ee/docs/PROJECT_INDEX.md)
- [CarKviz](docs/engineering/GLOSSGURUS_SITE_BUILD.md#carkviz) открывается из сквозного баннера. Сейчас это демонстрация на Lada Vesta. Следующий этап — рабочая визуализация по фото автомобиля.
- [Подбор услуг](docs/engineering/GLOSSGURUS_SITE_BUILD.md#общий-подбор-услуг) позволяет вручную настроить до десяти услуг и собрать общий запрос на расчёт без фото.

Расчёт хранится в текущей вкладке. Запрос готовит письмо, которое пользователь отправляет через почтовое приложение.
