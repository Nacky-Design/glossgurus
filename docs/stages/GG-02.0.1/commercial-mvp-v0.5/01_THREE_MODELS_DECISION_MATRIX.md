# Three commercial MVP models — decision matrix v0.5

**CANDIDATE, not approved.** Comparison is a product recommendation informed by the official workflow and source v0.4; the scores below are **qualitative judgment**, not measured conversions or client-verified benchmarks.

## Service architecture options

| Dimension | A. All quotes by master | B. Partial automatic calculations | C. Hybrid quote case (proposed) |
|---|---|---|---|
| What customer receives immediately | Saved list and request status, no personalized price | Subtotal for eligible lines + «уточнить» elsewhere | Source-aware per-line statuses, eligible subtotal **when present**, one tracked request and master feedback |
| Primary CTA | «Отправить на расчёт» | «Получить расчёт остальных работ» | «Запросить персональный расчёт» or «Отправить выбранное» (consistent with actual outcome) |
| Relationship of website price examples to customer quote | Informational only | Must not be treated as calculated by default | Explicit reference/preliminary/manual separation |
| Who owns commercially uncertain lines | Master | Often out of band unless extra workflow designed | Explicit owner and resolution state inside quote case |
| User sees complete order amount when mixed? | No until master | No; only subtotal | No; only eligible subtotal, then complete reviewed proposal from master |
| Supports 10 directions now | Yes with manual channel | No trustworthy numbers without verified tariffs | Yes by manual fallback; automate selected procedures later |
| Deduplication / compatibility | Master checks; product can flag | Must prevent duplicate prices | Draft flags, specialist resolution and audit trail |
| First-release implementation effort | Lowest workflow cost, still needs real submission | Moderate pricing and high QA for trustworthy subtotal | Higher state/model planning; **phase 1 can ship manual-only flows** |
| Misleading price risk | Low if worded correctly | High if subtotal looks like «итого» | Contained by explicit statuses and no total until all lines verified |
| Operator load | Higher | Still significant for non-covered lines | Initially similar to A; potentially lower once tariffs and workflows verified |
| Scalability to other studios | Limited if each uses custom manual pipeline | Limited by tariff fragmentation | Greater if pricing is tenant/config driven, not client-hardcoded |
| Biggest failure | Lost/slow quote response | Customer mistakes partial subtotal for final price | Complex state management; requires case ownership and receipt |
| Dependence on client tariff sign-off for Phase 1 | None for amounts | Necessary for numeric output | None for manual-only Phase 1; necessary **per activated automated procedure** |

## Distinguish B from C precisely

B is a **computational feature**: some lines get estimated amounts. C is the **full commercial interaction**: a quote case carries per-line price provenance, pending actions, specialist evaluation and acceptance status. C may contain B's calculator as an optional subsystem later.

This distinction matters: if hybrid were defined merely as "some lines auto, some manual", it would be indistinguishable from B and would not address abandoned leads and unsupported claims.

## Proposed evaluation dimensions (no invented weights)

Each dimension must be reviewed by product owner and studio:
- **Truthful promise**: customer cannot confuse informational price, partial subtotal, and final agreed cost.
- **Conversion friction**: the path to request quote works for users who know nothing about vehicle category, film brand, or exact work methods.
- **Service continuity**: all ten pages + Hero converge into the same editable request.
- **Operational feasibility**: studio has a real owner, receipt channel, response handling and status updates.
- **Commercial control**: price source version, approved lines, package inclusions and promotions are auditable.
- **Time to meaningful release**: human-only pricing can begin without delaying on mathematical coverage of all ten services.
- **Progressive automation**: verified subsets can be activated without changing page architecture, manually checking risky combinations.
- **Mobile experience**: 320–430px, keyboard/focus, sticky CTA, non-hover comparison, resilient navigation.

## Recommended release choice (to be approved)

**C architecture with A economics in Phase 1:** submit one fully structured request, specialist computes and responds; no live personalized sums until applicable rate approval. Phase 2 can selectively activate B for eligible combinations within C.

This avoids two false dichotomies: (1) either all ten services auto-price or none can launch, (2) hybrid requires immediate AI or complex backend for every price.

## Alternative if verified backend is not ready

If the request can only open a Telegram or email draft, label it honestly **«Подготовить сообщение»** and show instructions to send; do not display «Заявка отправлена». This is a *non-receipted transition*, not Phase 1 of a fully tracked hybrid service. Use it solely as a clearly identified prototype/fallback, not a hidden production success.

## Decision tests

- **T1** Customer selects vinyl with no approved tariff → no invented number; full manual request possible.
- **T2** One eligible PPF procedure + manual vinyl and tint → partial eligible amount clearly scoped; not a combined total.
- **T3** All values are only public examples → no automatic personalized total.
- **T4** Customer changes brand, zone or car after a preliminary price → affected estimate invalidated.
- **T5** Delivery fails → preserve draft and report error, not success.
- **T6** Request arrives at master → expected immutable snapshot + separate review decisions and eventual quote.

## Conditions to reject C

If no one at the studio can own replies / requests, no reliable receiving channel exists, or no team can maintain state transitions, **do not pretend to have hybrid case tracking**. Present A as a manual-service UX with transparent communication and upgrade later. No evidence of a currently selected CRM/vendor is available in the source package.
