# OrderDraft → QuoteRequest → QuoteCase: data and phased MVP v0.5

**CANDIDATE ONLY; not production API or code task.**

## Separate data responsibilities

| Object | Editable? | Owner | Purpose |
|---|---|---|---|
| OrderDraft | Yes | Customer/client UI | Vehicle, scoped services, variants, optional photo reference, uncommitted previews |
| QuoteRequest | Immutable snapshot; revisioned | Receiving system | Exactly what was submitted, preferences/consents, idempotency key |
| DeliveryReceipt | Immutable event | Receiving transport | Verify acceptance; never infer from button click |
| QuoteCase | Versioned review state | Assigned master | Clarifications, overlap resolution, actual work scope |
| MasterProposal | New version for each substantive edit | Master/studio | Human reviewed itemized scope/conditions/price |
| AgreedScope | Separate explicit agreement event | Studio + customer | Actual agreed cost before works |

## Draft line: conceptual schema, NOT code

- Stable **itemId** so visiting the vinyl workbench and standalone dechrome page edits the same line.
- One of 10 **serviceId** values; concrete **procedureId** and canonical **partIds** where known; selected package version with confirmed included parts.
- **selectionStatus**: PREVIEW / COMMITTED / NEEDS_REVIEW.
- **materialIntent** (color, gloss, desired appearance) distinct from confirmed stock **materialSku**.
- **priceStatus**: UNPRICED / REFERENCE / PRELIMINARY / MANUAL / STALE / BLOCKED.
- Only priceStatus PRELIMINARY can hold an amount eligible for a provisional computed subtotal, plus provenance, effective tariff version and **input fingerprint**.
- **origin**: Hero quiz or inline service page, never used as reason to duplicate an existing physical job.
- Optional photo belongs to a separate media/consent process, not serialized as base64 into the commercial draft.
- **draftRevision**, dates and snapshot identity needed to distinguish edits from prior submitted requests.

## Invariants

1. Hover, default card/image, preview slider and visual angle never create a chargeable line.
2. COMMIT adds/updates a canonical work identity; duplicated route always edits one itemId.
3. Exact included work is not double-billed; unknown overlap remains a review question with both intents preserved.
4. Changing car, coverage, brand or tariff invalidates only dependent prices.
5. Back and closing overlay never silently reset committed draft; an unsaved edit gets an explicit save/discard path.
6. Request snapshot is immutable; later changes create a new revision rather than rewriting submitted evidence.
7. A real receipt, a master proposal and agreed final price are three different states.
8. No "grand total" for a mixed order with some unresolved/manual lines.
9. Only confirmed campaign may modify billable coverage; publishing a promotion is not a verified contract.
10. Unknown vehicle category or material never triggers nearest-neighbor price substitution.

## Event checkpoints

| Event | State mutation | Must not happen |
|---|---|---|
| PREVIEW_CHANGE | Workbench only | Charge, submit or overwrite draft |
| COMMIT_SERVICE | Add/update one normalized line | Duplicate service by navigation |
| CHANGE_VEHICLE | Reevaluate applicable price rows | Reset unrelated services |
| CHANGE_FILM | Mark affected estimate STALE/MANUAL | Keep old estimate as current |
| DETECT_OVERLAP | Flag NEEDS_REVIEW or INCLUDED when validated | Double charge or silent deletion |
| OPEN_GLOBAL_QUIZ | Reuse same draft, show current selected | Start empty silently |
| SUBMIT_REQUEST | Freeze request snapshot, start SENDING | Mark RECEIVED immediately |
| SERVER_RECEIPT | Record actual acknowledgement and case ref | Claim final price agreed |
| DELIVERY_TIMEOUT | Preserve draft, status uncertain | Duplicate lead on each retry |
| MASTER_REVIEW | Create proposal revision | Modify previously accepted proposal invisibly |
| CLIENT_AGREEMENT | Record explicit scope/price agreement | Treat request submission as assent |

## Rollout in four gated phases

### Phase 0 — present GG-02.0.1
Commercial IA/UX research. Source examples, overlaps, case handling and mobile scenarios documented; **no product code / no deployment**.

### Phase 1 — manual-priced workflow within hybrid-ready model (future, only after explicit approval)
All 10 service pages use common draft. Global quiz from Hero, embedded selectors directly accessible on service pages. Customer sends one structured request. A **verifiable receiving channel** (backend / provider with acknowledgement) supports actual "received"; specialist reviews, responds, and final price is later agreed. **No personalized instant pricing**. Public price examples may be educational, not summed.

If only mailto/Telegram draft exists, call it **assisted manual contact**, not tracked submission. Never make a false receipt claim.

### Phase 2 — selectively approved preliminary tariffs (future)
Enable eligibility per **specific procedure + vehicle class + scope + material + tariff version** with signed client validation, feature flag and automatic fallback to manual. Do **not** activate by broad ten-service category. Test stale, mixed and package conflicts.

### Phase 3 — operational / CRM optimization (optional future)
Case ownership UI, status synchronization, quote revisions, analytics, editable tariff registry and ongoing QA. Full auto price for all ten services is **not** an assumed goal or requirement.

## Certification before enabling one automatic line

A named commercial owner approves materials, package includes, car category, formula and effective validity. Mixed quote UI tested, source record available, conflict handling passes, line invalidation passes, rollback prepared, actual operator response channel proven. Confirm on mobile 320,375,390,430 and desktop, including focus/keyboard. Absent this evidence the line stays MANUAL.

**No current commercial-v0.4 source provides such a complete signed eligibility certificate.** This describes available research, not the studio's internal price systems.
