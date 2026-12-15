# Pricing and mixed orders v0.4

**CANDIDATE / NOT APPROVED**. Pricing is not executable business logic until materials, vehicle classes, applicability, package contents and a price-effective date are confirmed by GlossGurus.

## Source-derived commercial policy

The official site says the *exact* cost is established after consultation and inspection and fixed before work. It publishes prices, four category tables for some operations, and model/geometry/film-dependent conditions. Therefore, \`publishedAmount\` and \`customerEstimate\` are distinct data.

## Proposed price truth model

\`\`\`ts
type PriceStatus =
  'reference'     // published example, cannot be summed into quote
  |'preliminary'  // calculated under confirmed tariff + applicable complete parameters
  |'manual'       // price determined by master
  |'unpriced'     // initial selection not yet evaluated
  |'stale'        // changed dependency invalidates estimate
  |'blocked';     // compatibility/availability unresolved

type PriceEvidence = {
  originalSourceUrl: string;
  verifiedAt: string;          // web check, not client price approval
  tariffVersion?: string;      // REQUIRED for preliminary
  approvedForCalculation?: boolean;
  categoryMappingVersion?: string;
  materialSku?: string;
  applicabilityRule?: string;
};
type CommercialLine = {
  itemId: string;
  procedureId: string;
  scope: string[];
  sourceMode: 'service-page'|'global-quiz'|'manual-request';
  status: 'preview'|'committed'|'requires-review';
  price: {
    status: PriceStatus;
    amount?: number;
    min?: number;
    max?: number;
    currency: 'RUB';
    evidence?: PriceEvidence;
    inputFingerprint?: string;
    explanation: string;
  };
};
\`\`\`

## Evaluation order (human UX, not computed here)

1. Confirm explicit user commit: no reference amounts added from mere preview.
2. Validate canonical procedure and scope / check each package inclusion.
3. Run duplicate + compatibility checks. A detected conflict is **not** quietly deleted.
4. Resolve applicability: car make/model/category, work scope, material technology/brand/stock, prep and source tariff version.
5. If **all** conditions are client-approved and formula fully specified, offer \`preliminary\` under exact conditions. Otherwise use \`reference\` (adjacent informational amount) and/or \`manual\`.
6. Do not run coupon/gift logic until active campaign and mutual exclusivity are verified.
7. A revision to vehicle, material, coverage, package or tariff invalidates **only dependent lines**; preserve unaffected line states and selected options.
8. At submission, record the textual summary, price statuses and evidence provenance; do not assert an order was received until the backend gives a real receipt.

## Four-category pricing tables

The official site includes four vehicle categories and category examples. **Do not derive a category from body shape alone**. The site describes category examples by named models, not an exhaustive classifier. Unknown model or classification => manual. For many rows HTML flattening presents values in reversed order: category assignment needs visual DOM/screenshot or client cross-check before turning numbers into structured tariff arrays. See \`02_SOURCE_PRICE_AND_MATERIAL_REGISTER.md\`.

## Aggregation policy for complete / mixed quotes

| Committed chargeable lines | Display | Prohibited UI wording |
|---|---|---|
| All \`preliminary\` and mutually compatible | «Предварительная стоимость выбранных работ: X ₽» plus caveats | «Окончательная цена / оплачено» |
| One or more \`preliminary\`, others \`manual\`/\`reference\`/\`unpriced\` | «Ориентир по рассчитанным работам: X ₽; ещё N работ требуют оценки мастера» | «Итого X ₽» |
| All \`manual\` or \`reference\` | «Стоимость оценит мастер»; list published examples only as informational | «0 ₽ / бесплатно» |
| \`stale\` | «Ранее рассчитанный ориентир устарел»; CTA «Обновить оценку» | Old amount without stale label |
| \`blocked\` / incompatible / unknown inclusion | «Требуется проверка состава / совместимости»; request possible | Sum conflicting works into fixed total |
| Empty draft | «Пока нет выбранных работ» | «Цена заказа 0 ₽» |

A range \`min/max\` is only summed when all relevant lines are eligible and compatible with a confirmed rule. A mixed request with at least one manual line never gets a **complete estimated total**, though known sub-lines may be separately visible.

## Case studies

**A — PPF risk area + headlight separate**
- The risk package includes headlight film *per current website textual description*. A separately added headlight service may be duplicate.
- UX: «Защита фар уже предусмотрена пакетом “Зоны риска”. Уточните различия материалов/условий». Until package match approved, \`requires-review\` rather than independent full sum.

**B — Vinyl + dechrome**
- From inline vinyl, customer selects exterior dechrome. Global quiz / dechrome route reuses original itemId and configuration.
- GlossGurus public antichrome example **30,000 ₽** is reference, not automatically added to vinyl package.

**C — tinted front glass + protected windshield**
- Same surface can legitimately receive distinct operations; combination must be checked for physical compatibility, legal limits and warranty.
- Price statuses are manual/blocked until compatibility confirmed; preserve chosen intentions.

**D — detailing wash + care**
- Detailing wash's official description includes routine wheel, arch and tar cleaning, waxing and wet interior clean. If customer selects separate professional wheel cleaning or leather conditioner, **not automatically identical** without exact technique/scope.
- Mark overlap for review; do not silently waive, sum or remove.

**E — published 220k matte + decorative vinyl request**
- Public price says \`матовая пленка\` and describes protection of paintwork. **Do not label as decorative PVC vinyl price**. Show "Стоимость виниловой оклейки уточним после выбора технологии и автомобиля."

## Freshness and source certainty

An old quote must not survive changes to actual inputs or price/offer validity. The date a webpage was checked != the effective date a client-approved tariff starts. Store both separately. Do not give a final price for demo vehicle with unknown client tariff.

## Client decisions necessary before any numerical automation

- A commercial **tariff owner** and approved effective version.
- Explicit \`procedureId\`, vehicle category mapping, scope, material and preparatory work for each line.
- Conditions of estimate vs fixed quote, including promos and replacement of pre-existing film.
- Real backend receipt, privacy retention, incident response when quote cannot be delivered.

*This file contains no invented prices; only pricing statuses and source-grounded case references.*
