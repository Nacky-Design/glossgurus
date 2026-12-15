# End-to-end UX of commercial MVP, including ten services

**CANDIDATE.** This is a flow/interaction specification, not implemented software.

## Entry and common route

\`\`\`text
HERO «Рассчитать стоимость» ──> Global quiz ─┐
                                               ├─> Shared OrderDraft
Service page ──> Open inline configurator ─────┘
           (no launch gate; current service known)

Preview / choose → explicit commit → check duplicates & compatibility
→ editable summary (per-line source/status) → request quote
→ actual delivery acknowledgement (if available)
→ specialist case review → preliminary/individual proposal
→ client consult/inspection → agreed final price before work
\`\`\`

**No visitor must know a film brand, paint diagnosis, stock SKU or exact vehicle category.** When inputs are unknown, "Не знаю / Подберём с мастером" remains valid and creates a manual request.

## 10 service paths at commercial MVP Phase 1

| Service | Inline choice | End of configuration | Quote state in Phase 1 | Promises forbidden |
|---|---|---|---|---|
| PPF \`body-wrap\` | Hood/risk/full package preview from Anton + text list | «Добавить выбранный вариант в расчёт» explicit | Manual until scope/category/material confirmed; public example separate | Exact cost for all cars; automatically gift headlights |
| Decorative vinyl \`restyle\` | Default demo image, optional own photo, visual finish/color; scope | Commit intended look and material question, AI optional | Manual (no confirmed decorative-vinyl tariff) | Claim illustrative HEX = available real SKU; use colored PPF rate |
| Tint \`tint\` | Shade, zone, inside/outside/day-night demonstration; material selection if client provides authorized catalogue | Commit non-clear zones with brand unspecified allowed | Manual; ASWF/LLumar public examples informational | Treat 20% film as guaranteed legal visible transmission of vehicle glass |
| Glass protection \`glass-protection\` | Windshield/panorama choice + material «помогите выбрать» | Commit selected glass zones | Manual | Compatibility with tinted glass guaranteed |
| Wash \`wash\` | Complex/detail/request advice | Commit desired package/request | Manual pending exact category table and included operations | Automatically sum wax twice |
| Interior cleaning \`interior-clean\` | Whole salon/target areas/unsure, note condition optionally | Commit intended scope | Manual | User must diagnose chemical method |
| Polish \`polish\` | Goal «вернуть блеск / убрать дефекты / не знаю» | Commit goal, specialist picks soft/abrasive | Manual | Promise technique based on uninspected photo |
| Interior film \`interior-film\` | Eligible elements or «другие» | Commit intended interior parts | Manual | Assume every car has same trim geometry |
| Dechrome \`dechrome\` | Full/look at certain details/unsure; linked to vinyl selection | Commit or edit same canonical work item | Manual | Duplicate second dechrome when visiting standalone page |
| Care \`care\` | Antirain/leather treatment/leather ceramic/PDR independently or advice | Commit actual requested procedures | Manual | Single generic «уход» tariff; assume promo currently valid |

**All 10 paths share** «Выбрано N работ» → editable order summary, "Запросить персональный расчёт". No item is added just because its card is selected as demo.

## F1. Hero → global quiz → mixed request

1. User clicks primary Hero CTA; enters multi-service chooser, not directly into a given service.
2. Choose PPF, tint, vinyl; create provisional preview selections.
3. Explicitly commit each desired job or one visibly itemized review action with clear scope.
4. Full draft contains 3 scoped work lines, not a single generic "car service" line; missing brand produces master review.
5. Checkout shows no fabricated final quote. It explains that master will inspect vehicle and agree price.
6. User submits contact choice and comment; only a **real receiving transport** may confirm "Отправлено".
7. If transport unavailable, preserve draft and offer honest alternate channel without false success.

## F2. Vinyl page → anti-chrome → standalone anti-chrome page

1. Workbench open immediately; demo car visible; choose finish/color intention.
2. Optional own photo may be attached; upload and AI not required to request quote.
3. In vinyl workbench choose anti-chrome for trim; commit vinyl and dechrome as separate canonical work.
4. Visit anti-chrome route: show "В заказе уже есть антихром" with **edit** not "Add again".
5. Edit only dechrome parts; unchanged vinyl remains. Return to quote case: 1 vinyl + 1 dechrome.

## F3. PPF package + overlapping headlight

1. Display "Зоны риска" example as preview, without automatic order insertion.
2. User confirms package. System knows confirmed **coverage only when package definition has client approval**.
3. User then chooses headlight protection elsewhere. If known included: "Уже включено в пакет". If not verified: "Уточним у мастера", no auto-added second price.
4. Existing committed lines preserved; manual case includes the overlap note.

## F4. Tint + other film on same glass

1. User chooses tint for front glass; shade preview remains educational.
2. User opens glass-protection page and chooses windshield protection.
3. Both selections are allowed as *intent*; compatibility flagged for technician.
4. No combined fixed price; master decides material/sequence/legal applicability; user can edit one option.

## F5. Care inside wash package

1. Choose detailing wash; package includes some routine cleaning and wax per public text, but approved included set may be unknown.
2. Add special leather care or hard wax. Compare canonical procedure and actual method; generic similarity isn't enough.
3. If exact inclusion validated: explain "included"; otherwise a manual-review relation preserving intent.
4. Avoid silent reduction or double charge.

## F6. Partial numerical eligibility (future Phase 2)

1. Two committed lines: A has valid client-approved preliminary formula; B requires manual review.
2. Summary reads "**Ориентир по рассчитанным работам — X ₽. Ещё 1 работа требует оценки**" (X only from real tariff, *no invented example in production*).
3. CTA remains "Запросить персональный расчёт"; cannot call X "Итого".
4. When scope changes, A may become stale. Recalculate only if still eligible, otherwise move to manual; never preserve invalid price as current.

## F7. Unfinished selection / exit / return

- Navigation does not discard already committed items. Uncommitted edit must be explained: save/continue editing or discard *just this edit*, not the whole request.
- Browser Back is not Reset; return to previous context. Session storage / cross-tab retention needs privacy/product approval; do not persist sensitive photos or contacts in URL.
- Closed global quiz should have a way to resume draft. Opening a service page should not add default options.

## F8. Real failure / alternative delivery

- Submit button pressed → "Отправляем" pending; if HTTP/CRM/Telegram gateway rejects or timeouts, show retriable error while preserving selections and entered contact.
- "Создать сообщение" fallback must require user to press send in external app; do not mark delivered until confirmed.
- On successful reception show case/reference number only if actually issued; do not fabricate response SLA.

## Mobile-first structural rules (320–430px)

- Service page shows inline tool **near its meaningful introductory context**, not buried after long generic marketing blocks; no arbitrary second "Launch configurator" step.
- Workbench: car image (fully visible and accessible) → finish, color, optional extras → reviewed scope → quote CTA. Sticky CTA appears only when it doesn't obscure controls, keyboard, bottom safe-area or page actions.
- Preview image may remain sticky only as long as it does not consume crucial vertical space on short mobile screens; test Safari actual viewport and dynamic bars.
- Touch targets >=44px; minimum readable controls/body sizes, logical focus, image swipe cannot hijack vertical scrolling, no critical affordance only on hover.
- Price disclosure must distinguish "Ориентир" from "Итого" in plain text; not color-only status. If no eligible subtotal, do not show a big "0 ₽".
- Summary has one accordion per service, badges for "Требует оценки / Уточнить совместимость", persistent edit/remove with undo; separate checkbox for optional photo processing consent if needed.
- QA viewport matrix: 320, 375, 390, 430, 1440, 1920; real iPhone Safari and keyboard; 200% zoom / reduced motion.

## Cross-page UX acceptance

- One draft survives navigation and unrelated selections.
- No duplicate dechrome, rear hemisphere, or headlight work from two routes.
- Every user can submit a request without photo or AI.
- Accurate error/success, no bogus price or unavailable-material promise.
- Payment is not collected in this MVP; no card checkout assumed.
