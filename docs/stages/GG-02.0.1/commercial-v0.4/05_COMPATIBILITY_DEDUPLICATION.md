# Compatibility + deduplication: critical relation table v0.4

**STATUS: RESEARCH RULES / CANDIDATE.** Entries below are **questions** about commercial/technical compatibility unless marked source-confirmed. A single vehicle part may undergo several distinct procedures and a package may include procedures at different stages. Correct solution is not a naive \`Set(serviceId)\`.

## Relation vocabulary

- \`EQUIVALENT_WORK\` — same canonical procedure on same normalized scope, regardless of entry route -> edit existing item.
- \`INCLUDED_IN_PACKAGE\` — a confirmed package includes the chosen procedure/scope -> no second independent charged line.
- \`PARTIAL_OVERLAP\` — same procedure on partly intersecting scope -> show split/adjust only if confirmed tariffs support; otherwise review.
- \`DIFFERENT_WORK_SAME_SURFACE\` — potentially compatible, **requires technical validation** for material and warranty.
- \`INCOMPATIBLE\` — confirmed physical/material or legal exclusion -> cannot auto-calculate both; offer alternative/consultation.
- \`POSSIBLE_BUNDLE\` — package includes prep/wash/aftercare but composition not confirmed.
- \`INDEPENDENT\` — separate operations, no known overlap (still customer vehicle dependent).
- \`UNKNOWN\` — conservative manual review.

## Critical relations

| From | To | Classification | UX policy | Verified basis |
|---|---|---|---|---|
| PPF risk set | Headlight PPF standalone | INCLUDED_IN_PACKAGE candidate | Show included disclosure; don't charge twice **after exact package confirmation** | Public risk-zone text mentions headlights; exact material matching unknown |
| PPF complete body | Hood/risk set | PARTIAL_OVERLAP | Propose replacing current package, not adding it twice | Both package scopes visible; precise hierarchy client pending |
| Protective colored PPF | Decorative PVC vinyl on same panel | DIFFERENT_WORK_SAME_SURFACE / likely incompatible execution | Show technology choice + manual specialist review | Physically distinct film intention; no official confirmed double-layer stack |
| Mat protective wrap | Colored decorative wrap | UNKNOWN | Don't auto-quote same panel twice | Film SKU/tech uncertain |
| Full decorative vinyl | Dechrome selected trim | Different surfaces likely, potential detail overlap | Keep separate item unless actual trim same part; confirm | Two published directions, CarKviz has anti-chrome extra |
| Dechrome from vinyl | Dechrome standalone route | EQUIVALENT_WORK when part/scope matches | Edit same itemId; never duplicate for entering from different UI | Approved shared OrderDraft principle |
| Tint rear hemisphere | One rear pane tint standalone | INCLUDED_IN_PACKAGE candidate | Do not bill panel twice when hemisphere package indeed covers it | Rear-hemisphere service category; exact glass checklist client to confirm |
| Ordinary tint | Athermal tint on same glass | UNKNOWN / alternative material choice | Show replace/consultation, avoid two simultaneous tint layers | Separate product family on site, no layering policy |
| Tint windshield | ClearPlex/Rayno windshield protection | DIFFERENT_WORK_SAME_SURFACE | Flag compatibility/legal/visibility for master; no guaranteed combined quote | Official separate services |
| Protect panoramic roof | Tint panoramic roof | UNKNOWN | Request master; no unsupported material claim | Rooftop protective film published, tint roof not fully normalized |
| Detailing wash | Complex wash | POSSIBLE_BUNDLE / alternative intensity | Prompt whether replace, retain one main wash booking | Official distinct packages |
| Detailing wash with wax | Extra hard wax | INCLUDED_IN_PACKAGE candidate | If same procedure and finish confirmed, mark included | Official detailing description mentions hard wax |
| Routine wheels cleaning inside wash | Dedicated wheel detailing | POSSIBLE_BUNDLE | Ask if separately meaningful; don't auto-delete deeper work | Similar surface, different depth |
| Wash wet interior cleaning | Full interior chemical clean | DIFFERENT_WORK_SAME_SURFACE / different intensity | Keep both only if client wants; show possible preparation overlap | Official descriptions distinct |
| Interior chemical clean | Ozonation | POSSIBLE_BUNDLE | Confirm package; no automatic free ozonation | Published as separate row |
| Leather conditioner | Leather ceramic | UNKNOWN (order / compatibility) | Ask master; avoid assuming substitutability | Two separate site services |
| Body ceramic after polish | Prep / surface decontamination | POSSIBLE_BUNDLE | Flag pricing inclusion of prep, not blindly charge twice | Body ceramic listed separately |
| Soft polish | Abrasive polish same surface | UNKNOWN / usually alternative strategy | User picks goal; master defines procedure | Two published rows, no authorised simultaneous package |
| Interior-film screen | Exterior PPF | INDEPENDENT | Independent surfaces; preserve both | Separate published services |
| PDR dent work | Paint film or polish over same damaged area | UNKNOWN (sequence) | Review order and substrate suitability before final scope | PDR separate specialist evaluation |
| Anti-rain gift with risk PPF | Paid anti-rain care | PROMO_OVERLAP candidate | Explicit promotion disclosure once verified; never auto-free | Official promotions, validity unknown |
| LLumar rear tint gift with full-body PPF | Paid rear tint | PROMO_OVERLAP candidate | Explain offer if eligible and active, choose one chargeable line | Official promo, validity/terms unknown |
| Headlight polish gift with headlight PPF | Standalone headlight polish | PROMO_OVERLAP candidate | Check active deal and exact bundle before treating included | Official promo, validity/terms unknown |

## Duplicate decision order

\`\`\`text
1. Normalize procedure + parts and variants (not string similarity alone).
2. Match existing committed identities; preview never creates duplicate.
3. Check package lineage (explicit included work) and optional prep.
4. Check material technology / commercial compatibility.
5. Check active offers separately, with dates and mutually exclusive policy.
6. Assign: editable existing | included, no charge | manual review |
           confirmed independent, price separately.
7. Recompute *only eligible* preliminary line prices.
8. Display compact explanation with an undo / edit path, never silent deletion.
\`\`\`

Examples of customer-facing copy:
- «Эта работа уже входит в выбранный пакет. Отдельно оплачивать её не нужно.» *Only if package verified.*
- «Вы уже добавили антихром. Измените выбранные детали — повторная услуга не появится.»
- «Услуги затрагивают одно стекло. Возможность их совместного выполнения уточнит мастер.»
- «По двум работам стоимость будет рассчитана отдельно. Показанная сумма — только за уже оценённые работы.»

## Seven mandatory cross-service regression journeys

1. Enter PPF risk set → add headlight film elsewhere → avoid double charge.
2. Enter vinyl → add dechrome → open standalone dechrome → edit unchanged itemId.
3. Enter tint ASWF rear → change to LLumar → no second rear tint line; price stale.
4. Enter ordinary tint → athermal same glass → prompt replace/review, no second automatic charge.
5. Enter detailing wash → add hard wax → treat overlap only if verified inclusion.
6. Enter polish + ceramic → verify prep/extras/price independent, no invented combo discount.
7. Enter full-body PPF → qualify for tint gift? → preserve existing tint line until campaign validated.

All paths must retain non-overlapping items, source and editability across back/forward, refresh and global quiz. Mobile functionality must not rely on hover.
