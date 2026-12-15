# Канонический OrderDraft v0.3 — продуктовый контракт, НЕ production API

## Термины
- **Категория услуги** (`serviceId`) — одно из 10 направлений официального каталога.
- **Коммерческая процедура** (`procedureId`) — конкретная оплачиваемая работа (например, защита фары, антидождь); перечень должен подтверждаться клиентом.
- **Зона** (`partId`) — стандартизованная часть автомобиля (например, `front-bumper`), не строка свободного ввода.
- **Пакет** (`packageId`) — коммерчески согласованный набор процедур/зон; его состав нужен для дедупликации.
- **Preview** — просмотр визуального варианта. **Staged edit** — локальное изменение. **Committed** — осознанное добавление в заявку.

## Логическая структура

```ts
// Псевдотипы для согласования поведения; НЕ импортировать как код.
type OrderDraftV3 = {
  schemaVersion: 3;
  draftId: string;
  revision: number;
  vehicle: {
    brand?: string; model?: string; year?: number;
    categoryId?: string; // 4 категории клиента; названия/алгоритм пока не утверждены
    priceContextRevision: number;
  };
  items: OrderItemV3[];
  photoAssets: PhotoAssetRef[]; // без base64/public URL/EXIF
  visualPreviews: VisualPreview[]; // per item, не общий один result
  quote: QuoteAggregateV3;
  contactRef?: string; // данные отдельно, приватно
  submission: { status: 'idle'|'validating'|'sending'|'received'|'uncertain'|'error';
                clientRequestId?: string; receiptId?: string; snapshotRevision?: number };
  navigation: { mode: 'inline'|'global'|'direct';
                returnRoute?: string; returnAnchor?: string; focusId?: string };
};
type OrderItemV3 = {
  itemId: string;                  // стабильный ID при редактировании из двух страниц
  serviceId: ServiceId;           // одно из 10
  composition: ProcedureSelection[]; // procedureId, partIds[], packageId?, materialId?
  options: ServiceSpecificOptions;    // union-перечень в 13_SERVICE_OPTION_SCHEMAS.md
  selectionState: 'committed'|'needs-review';
  sourceEntry?: string; updatedAt: string; revision: number;
  priceFingerprint?: string;
};
type UISelectionSession = { serviceId: ServiceId; previewChoice: unknown; stagedChoice: unknown;
  dirty: boolean; currentItemId?: string }; // не OrderItem, не оплачивается
```

## Основные инварианты

1. **`previewChoice` и подсветка пакета никогда не создают OrderItem.** Изменение stagedChoice не меняет цену заказа до явного подтверждения; CTA «Рассчитать этот вариант» совмещает commit и переход — без второго бесполезного шага.
2. `ADD_OR_UPDATE_ITEM` по канонической идентичности обновляет существующую позицию, не дублирует. При изменении режима `dechrome` с «полный» на «элементы» требуется явное подтверждение замены.
3. `Vehicle` один в v1; при смене автомобиля сохраняются позиции, но цены/совместимость, которые от него зависят, переходят в `stale`/`needs-review`.
4. `uiPreviewPreferences` (`tint.view`, `day/evening`, slider split) **не влияют на коммерческую позицию, цену, ревизию расчёта**.
5. `VisualPreview` хранит `itemId`, `inputFingerprint` (фото + релевантные визуальные параметры), `requestId`, `status` (`not-requested|queued|processing|ready|stale|error`). При ответе проверяем requestId и fingerprint; результат чужой/устаревшей операции не активируется.
6. `PriceQuote` хранит fingerprint автомобиля/материала/опций/актуальной версии прайса; после изменений инвалидируются только затронутые цены. Переключение освещения в симуляторе не инвалидирует цену.
7. Отправка использует неизменяемый snapshot и `clientRequestId`, повтор запроса — тот же идемпотентный ключ. `received` только с реальным receipt, внешняя почта/Telegram — `prepared-handoff`, не подтверждённая заявка.
8. Нельзя сериализовать фото, контакт и приватный идентификатор в публичный URL. Сохранение черновика между вкладками/обновлениями требует согласованного storage решения, с контролем версий и разрешением конфликта правок.

## Канонические события (UX смысл)

| Event | Изменение | Гарантия |
|---|---|---|
| OPEN_SERVICE(serviceId, entry) | Открывает модуль, загружает staged из committed | Не создаёт OrderItem |
| PREVIEW_OPTION / EDIT_STAGED | Только визуальный preview/локальный выбор | Цена заказа не меняется |
| COMMIT_SELECTION(serviceId, composition, options) | Добавляет/обновляет позицию и price stale | Явное действие, стабильный itemId |
| ADD_EXTRA(dechrome, ...) | Находит каноническую позицию/редактирует | Не создаёт второй антихром |
| REMOVE_ITEM(itemId) | Удаляет только выбранную позицию | Не удаляет авто/соседние услуги |
| CHANGE_VEHICLE(vehicle) | Инвалидирует зависимые оценки/совместимость | Параметры услуг остаются |
| REQUEST_VISUALIZATION | Начинает обработку соответствующего item | Не блокирует запрос расчёта |
| RECEIVE_VISUALIZATION(requestId, fingerprint) | Устанавливает ready либо игнорирует устаревшее | Не показывает старый цвет как новый |
| REQUEST_QUOTE | Пересчитывает по проверенным PricingRules/формирует manual | Не выводит вымышленные суммы |
| SUBMIT_ORDER(snapshot, clientRequestId) | Sending, затем receipt/error/uncertain | Никакого ложного Success |
| NAVIGATE_BACK / CLOSE_GLOBAL | Восстанавливает путь, фокус, scroll | Draft не очищается |
| START_NEW | Явная процедура сброса | Back не равен Reset |

## Срок жизни и приватность

- Сессия: держать данные выбора в памяти; **способ persistence ещё открыт**. Вариант: только обезличенные выборы в sessionStorage при соответствующей политике безопасности и согласованном объёме.
- Фотография: локальное URL-превью только текущей сессии; для AI — отдельное согласие/загрузка через защищённый канал; EXIF location удалить до передачи; оговорить удаление/retention.
- Контактные данные: отдельно от публичных URL/аналитики. Backend и срок хранения пока не выбраны.
- Multi-tab: если редактирование одной заявки из двух вкладок — обнаружить revision conflict и предложить восстановить/перезагрузить, не перетирать молча. Техническая реализация не выбрана.
