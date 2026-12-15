# Commercial Architecture v0.4 — critical desk review & DIS gate

**Stage:** GG-02.0.1 **OPEN, NOT APPROVED**. Research and source cross-check performed 2026-12-15. **This document is a critical review of a specification, not a usability test of 10 implemented pages.**

## Review scope

1. Cross-checked the ten category IDs with Anton's \`content/services-candidate.json\`.
2. Compared current public service names/price examples/material labels with official https://glossgurus.ru/#price.
3. Compared package overlap assumptions with GG-02.0.1 architecture v0.3.
4. Checked commercial fallback \`reference / preliminary / manual / blocked / stale\` in mixed orders.
5. Identified promotion double-charges and the false equivalence between colored PPF and decorative PVC vinyl.
6. Rechecked that preliminary estimates are never presented as client-approved fixed prices.

## Outcomes

| Audit question | Result | Outstanding work |
|---|---|---|
| Exactly ten service directions? | PASS: same ten IDs in Anton catalogue and previous architecture | Some marketing labels need client approval |
| Every direction has a possible commercial request? | PASS in proposed UI model, subject to validation | 8 service routes remain planned, not live |
| Direct public price existence vs a tariff formula? | DIFFERENTIATED | Collect vehicle-category, materials, scope and client sign-off |
| Decorative vinyl price confirmed independently of matte/colored PPF? | **NO** — cannot use 220k/280k as vinyl | Obtain real vinyl catalog/quote conditions |
| Tint brand and product family mapped to shade preview? | PARTIAL; official prices list ASWF/LLumar and athermal grades; simulator doesn't capture brand | Product + film brand selection architecture needed |
| Package price vs per-item options? | PARTIAL; risk/body PPF and wash are described, but exact composition/sign-off absent | Approved PackageDefinitions |
| Four-category table exact row and direction? | PARTIAL, especially wash flattening | Check visual source/table layout and approve mapping |
| Mixed-order total safe? | PASS at specification level | Cannot implement preliminary without approved price keys |
| Duplication of physical work across pages prevented? | SPECIFIED, NOT TESTED | Need implementation and live multi-route tests |
| Promo/gift price-override valid today? | **UNKNOWN** | Confirm dates/terms/current availability |
| Photo upload, real AI, quote receipt confirmed? | **NO** in checked CarKviz | Separate technical stage, not now |
| Legal/tint suitability of VLT on specific glass? | **NOT AUTO-VERIFIABLE** | Customer/technician check and applicable requirements |
| Site changed or deployed? | NO | Documentation-only branch |

## Critical blocking open issues

**P0 — false commercial promise risk**
1. Vinyl material and tariff differentiation: decorative PVC vs polyurethane/matte/colored PPF.
2. Client-approved tariff model, mapping of four car classes and applicability conditions; no guaranteed price.
3. Package contents / included prep / intersecting works need signing off.
4. Promo eligibility and overlaps with regular commercial line-items require a temporal authority.
5. Mixed quote, compatibility review and real receipt must be validated before launch.

**P1 — product usability and completeness**
6. Clarify exact commercial choice on tint page: ASWF/LLumar/athermal and allowed glass areas.
7. Confirm scope of detailing wash vs routine wash, chemically treated surface and wheel care.
8. Confirm exact procedure for interior film and antichrome: eligible parts and finishes.
9. Define whether wheel painting/wrapping is a supported paid procedure, or a visual request only.
10. Real mobile/browser tests and OrderDraft persistence are deferred until live prototype.

## Commercial confirmation register (not sent to Anton)

| Responsible party | Questions | Current fallback |
|---|---|---|
| Studio owner / service expert | Vinyl/TPU/PU material inventory + actual film technology; risk/full PPF included parts | Manual estimate |
| Studio commercial owner | Effective price version, car-category map, brands, package inclusions, work preparation | Reference only |
| Tint specialist | Film family choices, VLT interpretation, current restrictions, tint + glass protection | Needs-review |
| Detailer | Wash, full interior clean, polish/ceramic and care prerequisites | Manual |
| Marketing/commercial | Promo dates, gifts, conditions, exclusivity with already selected line items | Ignore for automated pricing until confirmed |
| Product/UX owner | Exact meaning of "add", "calculate", "request quote", cost subtotal with manual lines | Specification review pending |

## Gate recommendation — **KEEP OPEN**

No grounds yet to affirm numerical automation for all 10 directions. Sufficient to discuss IA/UX with explicit statuses, not to execute pricing engine or pass DIS Stage Exit.

### Allowed next options

- **Depth:** further commercial clarification, client-questions workshop and source layout check; keep on GG-02.0.1.
- **Audit:** focused review of 10-entry UX interaction around mixed pricing and variant selection, still no code.
- **Review candidate:** request user-level feedback to choose acceptable scope for quote: all-manual MVP vs partial preliminary only where tariff confirmed. This is a product decision, not automatic stage approval.

Not permitted: Codex integration, merge to \`main\`, false quote promise, Stage Exit, contacting Anton during vacation.

## Trace / evidence links

- Official categories and prices: https://glossgurus.ru/#price
- Official process / price agreement: https://glossgurus.ru/
- Anton candidate catalogue: https://github.com/webrelevant-dot/glossgurus/blob/main/content/services-candidate.json
- Previous architecture v0.3: ../../archives/GG-02/corrected-architecture-v0.3/00_START_HERE.md (from project root \`docs/archives\`)
- GG-02.0.1 Stage Gate previous: ../../../archives/GG-02/corrected-architecture-v0.3/10_DIS_STAGE_GATE.md

This is a public research document, not a signed commercial price book.
