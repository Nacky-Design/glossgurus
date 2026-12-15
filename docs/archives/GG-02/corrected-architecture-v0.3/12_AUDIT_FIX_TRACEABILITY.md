# Трассировка исправлений UX-X01—X20

**Как читать статус:** `SPECIFIED` = проблема получила проектное правило; это **не** `FIXED IN CODE` и не `QA PASS`.

| Audit ID | Приоритет | Проблема | Контракт v0.3 | Остаточный риск |
|---|---|---|---|---|
| UX-X01 | P0 | PPF preview vs commit | `03_ORDER_DRAFT_V03.md; 07_TEN_SERVICE_BLUEPRINTS.md` | Semantic rule defined; no UI/E2E verified |
| UX-X02 | P0 | Tint missing filmBrand | `05_PRICING_AND_MIXED_ORDERS.md; 07_TEN_SERVICE_BLUEPRINTS.md` | Manual quote until material selected; UI selection location pending |
| UX-X03 | P0 | Partial total missing | `05_PRICING_AND_MIXED_ORDERS.md` | Pricing states defined; tariff engine not implemented |
| UX-X04 | P0 | Dedupe deeper than serviceId | `04_PROCEDURES_AND_DEDUPE.md` | Procedure/part/package contract, business mapping pending |
| UX-X05 | P0 | Antichrome merge/replace | `03_ORDER_DRAFT_V03.md; 06_CROSS_PAGE_FLOWS.md` | Stable itemId and confirm replacements specified |
| UX-X06 | P0 | CarKviz default services | `02_SITEMAP_AND_TEMPLATES.md; 06_CROSS_PAGE_FLOWS.md` | Global empty entry contract, needs actual reset/hydration implementation |
| UX-X07 | P0 | Fake success and duplicate submission | `03_ORDER_DRAFT_V03.md; 06_CROSS_PAGE_FLOWS.md` | Receipt and idempotency specified, backend absent |
| UX-X08 | P0 | Fake upload and AI | `03_ORDER_DRAFT_V03.md; 08_MOBILE_AND_STATE_MATRIX.md` | Separate honest statuses; real pipeline absent |
| UX-X09 | P1 | Preview stale global revision | `03_ORDER_DRAFT_V03.md` | Per-item fingerprint and requestId specified |
| UX-X10 | P1 | Clear/clear and PPF default | `06_CROSS_PAGE_FLOWS.md; 07_TEN_SERVICE_BLUEPRINTS.md` | Empty/preview semantics specified |
| UX-X11 | P1 | Unbounded service options type | `03_ORDER_DRAFT_V03.md` | ServiceSpecificOptions union specified in 13_SERVICE_OPTION_SCHEMAS.md; runtime validators pending |
| UX-X12 | P1 | Direct URL and return context | `06_CROSS_PAGE_FLOWS.md` | UX invariant specified; technical router undecided |
| UX-X13 | P1 | Seven SIMPLE unconfirmed products | `07_TEN_SERVICE_BLUEPRINTS.md` | Explicit manual fallback, client packages unresolved |
| UX-X14 | P1 | Inline hidden under large hero | `02_SITEMAP_AND_TEMPLATES.md; 08_MOBILE_AND_STATE_MATRIX.md` | First-control visibility rule specified; live viewport test pending |
| UX-X15 | P1 | Sticky CTA and keyboard | `08_MOBILE_AND_STATE_MATRIX.md` | Fallback and safe-area rules specified; iPhone test pending |
| UX-X16 | P1 | Wheels/ceramic outside 10 IDs | `04_PROCEDURES_AND_DEDUPE.md` | No fabricated 11th category; map to procedures after client approval |
| UX-X17 | P1 | Unnecessary miniquizzes | `07_TEN_SERVICE_BLUEPRINTS.md` | SIMPLE with 1-3 inputs and manual request |
| UX-X18 | P2 | HEX mistaken for real material | `03_ORDER_DRAFT_V03.md; 07_TEN_SERVICE_BLUEPRINTS.md` | Color intent vs SKU distinction |
| UX-X19 | P2 | Personal data in URLs | `03_ORDER_DRAFT_V03.md; 08_MOBILE_AND_STATE_MATRIX.md` | URL exclusions specified; privacy retention undecided |
| UX-X20 | P2 | UI kit implementation mismatch | `01_DECISION_AND_STATUS.md; 10_DIS_STAGE_GATE.md` | Deferred to GG-02.1 after architecture approval |

## Принципы повторной проверки
- Не понижать P0 до «закрыто» только из-за наличия текста в документе.
- Бизнес-матрица included procedures, формулы цены и разрешённые комбинации материалов должны быть подтверждены GlossGurus.
- Browser/mobile testcases остаются NOT_RUN.
- Никаких изменений в GitHub и Codex.
