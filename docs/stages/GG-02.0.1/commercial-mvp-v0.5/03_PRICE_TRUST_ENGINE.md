# Price confidence and tariff eligibility v0.5

**CANDIDATE, NOT AN EXECUTABLE TARIFF.** Previous source: [commercial-v0.4](../commercial-v0.4/04_PRICE_RULES_AND_MIXED_QUOTES.md).

## Levels of price evidence

| Level | Evidence | Allowed UI output |
|---|---|---|
| PUBLIC REFERENCE | A published GlossGurus price example; may depend on vehicle, material, scope | «Пример стоимости / от …» when factually correct, but **not** a personalized total |
| PRELIMINARY | Exact applicability inputs + current effective client-approved tariff + full package and compatibility checks | «Предварительная стоимость …», with version and conditions |
| MASTER PROPOSAL | Identified specialist reviewed complete scope, published an individual offer | «Предложение мастера» with its own date/conditions |
| AGREED FINAL PRICE | Customer and studio agreed scope/pricing after consultation/inspection under current terms | «Согласованная стоимость»; separate state |
| UNKNOWN | Missing input or unapproved formula | «Стоимость уточнит мастер», no 0 ₽ |

The official site says exact cost after consultation and inspection. It also separates preliminary evaluation from subsequent agreement before work. See https://glossgurus.ru/.

## Orthogonal states (never merge in one "status")

- Selection: PREVIEW / COMMITTED / NEEDS_REVIEW / REMOVED.
- Per-line price: UNPRICED / REFERENCE / PRELIMINARY / MANUAL / STALE / BLOCKED.
- Delivery: NOT_CREATED / SENDING / RECEIVED / DELIVERY_UNCERTAIN / DELIVERY_FAILED.
- Master review: TRIAGE / REVIEWING / NEEDS_CUSTOMER_INFO / QUOTED / CLOSED.
- Final agreement: NOT_AGREED / AGREED / REVISIT_REQUIRED.

A user clicking Submit is not the same as RECEIVED. RECEIVED is not QUOTED. QUOTED is not AGREED.

## Proposed ten eligibility checks, all mandatory for PRELIMINARY

1. The studio has approved the commercial procedure/package identity and exact inclusions.
2. Vehicle type, make/model and approved category mapping are known where price depends on these.
3. Work scope, parts and units are normalized.
4. Material technology, brand/family and SKU are verified where relevant. HEX-only color preference never passes.
5. Existing film, condition, preparation and quantity dependencies are either resolved or covered by signed formula.
6. Approved tariff has named owner, version and effective validity dates (web "checked at" is not validity date).
7. Overlap/compatibility/legal constraints are resolved; different work on same glass is not automatically duplicate.
8. Promotions and gifts have independent approved eligibility/version; if unknown, do not apply discount.
9. Calculation records currency, provenance, input fingerprint and explanatory conditions.
10. Any relevant edit or tariff update invalidates the affected price; manual fallback and rollback work.

Fail any check => MANUAL / BLOCKED / STALE, not approximated from a neighboring public figure.

## Service readiness based on available documentation (not a claim about studio internals)

| ID | Can show official example? | Client-approved executable tariff in inspected sources? | MVP output |
|---|---|---|---|
| body-wrap | Yes | Not evidenced | Manual |
| restyle (vinyl) | Official materials list vinyl; numeric vinyl-specific tariff not verified | Not evidenced | Manual |
| tint | Yes, with material families | Not evidenced | Manual |
| glass-protection | Yes | Not evidenced | Manual |
| wash | Yes, four categories, some source-layout uncertainty | Not evidenced | Manual |
| interior-clean | Yes | Not evidenced | Manual |
| polish | Yes | Not evidenced | Manual |
| interior-film | Yes | Not evidenced | Manual |
| dechrome | Yes | Not evidenced | Manual |
| care | Individual examples | Not evidenced | Manual |

Potential first eligible procedures after certification: fixed-scope PPF package, specific tint material/zone or confirmed wash package. This is **design hypothesis**, not a verified ranking or authorization.

## Mixed-quote presentation

- All committed compatible lines PRELIMINARY: «Предварительная стоимость выбранных работ: X ₽» + conditions.
- Some lines PRELIMINARY, others MANUAL/REFERENCE: «Ориентир по рассчитанным работам: X ₽; ещё N работ оценит мастер». **No "Итого X ₽".**
- All MANUAL / REFERENCE: «Стоимость оценит мастер». **No 0 ₽.**
- Conflicts: show the conflicting lines and "Требуется проверка совместимости". Never silently subtract, add or double-charge.
- STALE: previously shown estimate explicitly marked obsolete or hidden from current subtotal.
- Package inclusion: «Входит в выбранный пакет» only after approved inclusion mapping; not free gift by assumption.
- Range: aggregate only if every included range satisfies an approved applicability rule; a website table isn't a formula for an unclassified car.

## Recalculation invalidation matrix

| Changed input | Affected parts |
|---|---|
| Vehicle/model/category | All category-dependent estimated lines |
| PPF package, covered elements | PPF price, overlaps, package-linked promotions |
| Tint material/brand/window | Tint price and glass compatibility |
| Vinyl material SKU | Related vinyl price and preview; not unrelated jobs |
| Custom HEX | Visual rendering; pricing only if tied to a real material selection |
| Tariff version / promo dates | Affected source-derived rows |
| New information from master | New proposal revision; don't silently alter old agreed price |
| Simulator angle, day/night, slider position | No commercial change |

The current documents provide no approved active tariff version or source-validated, end-to-end calculation. Do not fake preliminary quotes.
