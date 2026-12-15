# GG-IA-05 — Контентная и функциональная модель

## Source of truth
- `GlossGurus.ru`: коммерческие факты, услуги, цены, контакты, фото и отзывы (финальная сверка перед выпуском).
- `webrelevant-dot/glossgurus/content/services-candidate.json`: существующие ID/пути и примеры, НЕ финальный утверждённый прайс.
- `Nacky-Design/glossgurus`: визуальная композиция сайта и ранее согласованный Art Direction.
- `Nacky-Design/carkviz`: компонентная логика, но НЕ доказательство готовой фото-загрузки/AI/серверной отправки.

## Универсальный ServiceData (предлагаемая схема)

```ts
interface ServiceData {
  id: string;           // stable: restyle, body-wrap, tint и т. д.
  title: string;        // бизнес-название
  marketingTitle?: string;
  slug: string;        // canonical, согласовать
  summary: string;
  media: Array<{src:string; alt:string; rights?:string}>;
  categoryIds: string[];
  interactionKind: 'vinyl'|'coverage'|'tint'|'simple';
  pricingRuleId?: string;    // вместо копирования цены в JSX
  examplePrice?: string;     // явно пример, с датой источника
  processSteps: Array<{title:string;body:string}>;
  faqs: Array<{q:string;a:string}>;
  seo: {title:string; description:string};
}

interface OrderDraft {
  source: 'hero'|'service'|'catalog'|'other';
  serviceId?: string;
  vehicle?: {brand?:string; model?:string; category?:string};
  photo?: {localId:string; uploadStatus:'local'|'uploaded'|'failed'};
  selections: Record<string, unknown>;
  pricing?: {status:'estimate'|'manual'|'confirmed'; amount?:number; currency:'RUB'; rulesVersion?:string};
  contact?: {name?:string;phone?:string;preferredChannel?:string};
  submission?: {status:'draft'|'pending'|'success'|'error';serverId?:string};
}
```

## Что не утвердили и не программируем как готовое
- Сколько и где хранить фото и передавать ли их в сторонний AI;
- какие услуги получают точную калькуляцию, а какие «по запросу»;
- каталог марок/моделей и категорий авто;
- внутренние serviceIds иных платформ и маппинг с CarKviz;
- реальный endpoint/CRM/Telegram bot для отправки;
- точные тарифы и условия для окончательного коммерческого предложения;
- UX после ошибочной генерации изображения.

## Правило ID
`body-wrap` — защитная PPF; `restyle` — винил; `tint` — тонировка. Разные источники показывают разные labels — не превращать разные labels в разные сервисы и не сливать разные услуги под общий ID.
