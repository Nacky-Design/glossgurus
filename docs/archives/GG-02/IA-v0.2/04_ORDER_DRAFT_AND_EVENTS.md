# GG-IA-04 — общая архитектура CarKviz / GG-UX-01

**Статус:** предлагаемая архитектура, не спецификация реализованного API. Отделяем бизнес-данные от UI-реакций и визуализации. Фреймворк (Vite/React) — деталь реализации; эти контракты независимы от него.

## 1. Слои системы

```mermaid
flowchart TD
  H[Hero / общий квиз] --> K[Unified Configurator]
  VP[Винил / встроенная мастерская] --> O[Единый OrderDraft]
  PPF[PPF / выбор зон] --> O
  T[Тонировка / симулятор] --> O
  S[Остальные 7 услуг / простые селекторы] --> O
  K --> O
  O --> V[Визуализация при поддержке]
  O --> Q[Прайсинг / требуется проверка]
  Q --> F[Единая форма и реальная отправка]
  V --> O
```

`ServiceCatalog` — ID, название, материал, варианты, официальный прайс, материалы, SEO. `ServiceConfigurator` — компонент выбора конкретной услуги. `OrderDraftStore` — единый черновик заказа. `VisualizationService` — опциональная асинхронная услуга. `PricingEngine` — предварительная стоимость по подтверждённым правилам. `QuoteSubmission` — подтверждённое сервером принятие заявки. `EntryAdapter` — предвыбор в зависимости от входа (Hero/general или service/inline).

## 2. Единый объект заказа (предлагаемый TS-контракт)

```ts
type ServiceId =
  | 'body-wrap' | 'restyle' | 'tint' | 'glass-protection'
  | 'wash' | 'interior-clean' | 'polish' | 'interior-film'
  | 'dechrome' | 'care';
type Entry = 'hero' | 'service' | 'catalog' | 'footer' | 'campaign';
type ServiceOption = {
  id: string;              // например tint:rear, body-wrap:risk-areas
  fields: Record<string, string | number | boolean | string[]>;
};
type OrderItem = {
  itemId: string;           // стабильный ID позиции, не индекс в массиве
  serviceId: ServiceId;
  sourcePage?: string;
  options: ServiceOption[];
  notes?: string;
  status: 'draft' | 'ready' | 'requires-review';
  updatedAt: string;
};
type Vehicle = {
  brand?: string; model?: string; year?: number;
  categoryId?: string;     // 4 категории студии, точные правила не утверждены
};
type UploadedPhoto = {
  source: 'demo' | 'user';
  status: 'local'|'validating'|'ready'|'error'|'uploading'|'uploaded';
  localPreviewKey?: string; // временная ссылка в памяти, не сериализовать в URL
  remoteId?: string;        // только с согласованной обработкой данных
};
type Preview = {
  status: 'not-requested'|'queued'|'processing'|'ready'|'error'|'stale';
  basedOnRevision?: number;
  resultId?: string;
};
type PriceQuote = {
  status: 'not-calculated'|'reference'|'preliminary'|'manual'|'invalid';
  amountRub?: number;
  minRub?: number; maxRub?: number;
  sourceId?: string; rulesVersion?: string; asOf?: string;
  explanation?: string;
};
type Submission = {
  status: 'draft'|'validating'|'sending'|'received'|'error';
  serverReceiptId?: string;
};
type OrderDraft = {
  schemaVersion: 1; draftId: string; revision: number;
  entry: { type: Entry; path: string; returnPath?: string; returnAnchor?: string };
  vehicle: Vehicle; photos: UploadedPhoto[];
  items: OrderItem[];
  preview: Preview; priceQuote: PriceQuote;
  contact: {name?: string; phone?: string; channel?: 'phone'|'telegram'; comment?: string};
  submission: Submission;
};
```

**Внимание:** это предложенная модель данных, НЕ утверждённые API-поля и не готовый backend. `contact` и фото — чувствительные данные; не сериализовать в URL и не сохранять без согласованного срока хранения и согласия. Концепция `localPreviewKey` не должна превращаться в постоянный публичный URL.

## 3. События и состояния

| Событие | Что изменяет | Что нельзя изменять |
|---|---|---|
| `OPEN_GLOBAL_QUIZ(entry)` | Контекст возврата и режим представления | Не сбрасывает draft без явного действия |
| `OPEN_SERVICE(id)` | Активный модуль, добавляет/находит позицию | Не дублирует `serviceId` при повторном входе |
| `SET_VEHICLE` | Авто, при необходимости инвалидирует цену | Не стирает выбранные услуги |
| `SET_ITEM_OPTION(itemId, option)` | Выбор одной работы/материала | Не трогает соседние услуги |
| `TOGGLE_ADDITIONAL(serviceId)` | Добавление/удаление одного OrderItem | Не копирует цену в два места |
| `SELECT_DEMO_PHOTO` | Смена фотоконтекста, preview stale | Не очищает опции |
| `SELECT_USER_PHOTO` | Валидация файла → локальное preview | Не делает вид, что AI обработал фото |
| `REQUEST_PREVIEW` | Отправка запроса по `revision` | Не блокирует расчет/заявку |
| `PREVIEW_READY(revision)` | Результат, только если `revision` актуален | Старый ответ не должен перезаписать новый |
| `REQUEST_PRICE` | Расчёт / статус manual | Не обещает точные цифры без правил |
| `OPEN_CHECKOUT` | Экраны подтверждения и контактов | Не возвращает к выбору уже выбранной услуги |
| `SUBMIT_ORDER` | sending → received/error по реальному ответу | Не показывает «отправлено» сразу по клику |
| `BACK_OR_CLOSE` | Возвращает страницу/скролл/сохранённое состояние | Не сбрасывает draft |
| `START_NEW` | Явное подтверждение сброса | Не срабатывает при обычном back |

### Состояния UI конкретной услуги
`idle` (без варианта) → `editing` → `ready-for-quote` → `price:preliminary/manual` → `checkout` → `submitting` → `received/error`. Визуализация параллельна: `not-requested → processing → ready/error`, `stale` после изменения материалов/цвета/фото. Защищаем от гонок асинхронных запросов версионированием `revision`.

## 4. Состав данных по десяти услугам (проект, не API)

- `body-wrap`: пакет `hood/risk-areas/full-body`; зоны из пакета. Переход не теряет именно выбранный пакет.
- `restyle`: тип vinyl, цвет/финиш, площадь подтверждённой оклейки, опции `dechrome` и `wheels` (последние требуют маппинга, т. к. wheels не отдельная из десяти услуг).
- `tint`: передние/задние зоны, оттенок и материал; `view`, `day/evening`, позиция split — только интерфейс просмотра, **не тарифные признаки**.
- `glass-protection`: защищаемые стекла, материал если есть.
- `wash`: пакет и состав ухода при подтверждении.
- `interior-clean`: зоны салона и тип услуги, состояние — текстовая оценка без автоматического диагноза.
- `polish`: вид обработки и доп. покрытие по прайсу.
- `interior-film`: выбранные элементы салона, тип защитной пленки.
- `dechrome`: элементы отделки, финиш; если добавлен из винила — ту же `OrderItem` редактирует собственная страница.
- `care`: выбранные процедуры, без принудительной упаковки разнородных работ в одну цену.

## 5. Как исключаем дублирование
- `serviceId` из каталога — единый; для одной и той же работы на разных страницах одна позиция заказа. Если клиент заказывает два независимых исполнения одной услуги (например, разные материалы на двух зонах), допускается несколько `OrderItem` только по осознанной модели, НЕ как побочный эффект навигации.
- Цены только из `PricingRules`/источника, UI не содержит собственных чисел в качестве бизнес-истины.
- Выбор оттенка тонировки в модуле Антона не появляется как независимый второй селектор в CarKviz; общий квиз показывает уже заполненные параметры.
- Сервисный модуль экспортирует `OrderItem`, не формирует собственную окончательную форму и не отправляет фото самопроизвольно.

## 6. Цена / заявка / фото — границы возможности
- В каталоге указаны примеры стоимости и 4 категории автомобилей, но не подтверждён полностью готовый тарифный алгоритм для всех десяти услуг. По умолчанию показывать ориентир с пометкой или «Оценит мастер».
- Существующая форма Антона формирует текст для Telegram/почты, не подтверждает серверный приём; текущий `submitForm()` CarKviz переходит к `Success` после проверки телефона, не вызывая сервер.
- Файловый `PhotoUploadScreen` CarKviz сейчас переключает экран без `input[type=file]`; `GenerationScreen` показывает 5-секундную имитацию прогресса. Это не реальные upload/AI. Не проектировать ошибки/результат как уже подключённые.
- Реальная фотообработка требует выбора провайдера, разрешённых типов файлов, лимитов, сроков хранения, удаления EXIF, защиты от публичной выдачи и политики персональных данных.

## 7. Контракт интеграции frontend (без решения о библиотеке)
Обе версии GlossGurus — Vite MPA/ванильный JS, CarKviz — React/TS. На архитектурном этапе не решаем «React везде» vs островок React vs iframe. Требуем только явные входные данные `serviceId, draftId, entry, vehicle`, событие изменения `OrderDraft`, кнопки сохранения, навигацию history/back и единый UI Kit. Способ монтирования выбирается после технологического spike.
