# GG-02.0.1 Commercial MVP v0.5 — critical audit & DIS checkpoint

**Status: OPEN / CANDIDATE / NOT APPROVED.** Source-based desktop review of model behavior; **not browser E2E and not DIS Stage Exit**.

## Adversarial scenarios and expected result

| ID | Scenario | Pass criterion | Remaining gap |
|---|---|---|---|
| M01 | User enters Hero, chooses three services | Single draft, no forced car-specific methods; one quote request | Interaction prototype not built |
| M02 | Opens vinyl page directly | Workbench expanded, not a secondary CTA | Not yet implemented |
| M03 | Vinyl uses custom color HEX | Stored as desired visual color, no SKU/price assumed | Material catalogue absent |
| M04 | Vinyl + anti-chrome + anti-chrome page | One dechrome itemId editable in both contexts | Shared draft not implemented |
| M05 | PPF zones-risk + headlights | Same work not billed twice when package inclusion confirmed; else review | Client package sign-off |
| M06 | Tint 20% front + glass protection windshield | Different procedures, same glass: manual compatibility; no fixed combined total | Expert confirmation |
| M07 | Rear tint chosen in ASWF then LLumar | Replace material; invalidate relevant price, not double tint | UI brand selection needed |
| M08 | Wash plus hard wax | Included only if exact package confirmed; otherwise needs-review | Package definitions missing |
| M09 | Polish + ceramic | Distinct services, clarify prep/inclusion | Expert work sequence |
| M10 | Care anti-rain as gift with PPF | Promotion applies only if active/eligible and agreed; no second paid gift | Promo dates/conditions |
| M11 | Car category unknown | Manual, no guess from SUV image | Client class mapping |
| M12 | All prices public reference examples | No computed total, no 0 ₽ | Public pricebook not executable |
| M13 | Eligible preliminary PPF + manual vinyl | Clearly scoped partial subtotal; "ещё работа оценит мастер"; no grand total | Requires approved tariff (not present) |
| M14 | User changes brand after provisional estimate | Related estimate STALE; unrelated lines preserved | Pricing integration pending |
| M15 | User changes surface package | Explicit replace/modify, not silent package merger | Package UI decision |
| M16 | Submit fails | No success message; retain draft and contact | Real transport not selected |
| M17 | Submit times out, server maybe received | "Не удалось подтвердить"; idempotent retry/check | Endpoint behavior pending |
| M18 | Browser opens messenger with prefilled message | Do not mark received until confirmed by actual system | Existing quote widgets mainly draft text |
| M19 | Specialist replies with revised quote | New proposal version, scope and status separate from receipt | Operator flow unimplemented |
| M20 | User requests no photo or AI | Can still request quote for every service | Real upload/AI separate |
| M21 | Mobile iPhone Safari keyboard opens | CTA does not cover controls; no horizontal overflow | Browser QA after implementation |
| M22 | User navigates back through five services | Committed draft remains, preview edits not silently inserted | Persistence plan requires design |
| M23 | Official rates change | Tariff version invalidates only affected computed lines | Commercial ownership pending |
| M24 | Studio can't own incoming cases | Do not pretend to provide tracked hybrid; manual-message fallback truthfully named | Studio workflow confirmation |

**Desk review result:** all 24 scenarios have documented proposed handling. No pass is claimed against a working product.

## Distinctive new findings vs commercial v0.4

1. **Confirmed source nuance:** the official website lists **vinyl films** as a material for color-change work; the lack is a **distinct validated decorative-vinyl tariff**, not proof that GlossGurus offers no vinyl.
2. **Option B vs C resolved:** B is a numerical calculation feature, while C is an end-to-end case workflow. Hybrid Phase 1 can have **zero** active automatic tariffs.
3. **Two receipts issue fixed in specification:** receipt from transport ≠ proposal by master ≠ final agreed cost.
4. **Submission timeout nuanced:** delivery can be uncertain, not definitely failed.
5. **Price certification:** independent from website reference price and the code's demo visuals; requires named approver, effective tariff, scope, compatibility and test coverage.
6. **Real backend not asserted:** an email/Telegram deep link is not a verified received lead.
7. **Automation not required on first release:** hybrid structure can be built around structured requests and human pricing, then enabled per verified procedure.

## P0 open before claiming live customer receiving / pricing

- No authorized/proven live receipt channel, operator case owner and safe retry confirmed.
- No signed tariff version, vehicle category mapping, material SKU requirements or client approved package inclusions.
- No confirmed promotion validity/compatibility; no basis for automatic discounts.
- No verified distinction in price of decorative vinyl compared with published matte/colored PPF.
- No deployment tests / no proof browser Safari workflow and state continuity.

## Product choices to confirm (not stage approval)

**Choice 1:** adopt C architecture with A manual-only pricing in Phase 1, or start A simpler and defer case tracking?  
**Choice 2:** what does "submission" mean at MVP: server-confirmed receipt, or explicit user-send in external messenger? Copy depends on reality.  
**Choice 3:** are published examples shown near selectors, with clear labels, or only in supporting price tables to reduce anchoring?  
**Choice 4:** which **specific** first procedure is worth validating for selective instant estimate after commercial certification (PPF, tint, wash or none)?  
**Choice 5:** which studio role owns tariff approval, new quote cases and response standards?

## Stage gate

- GG-02.0.1 research has advanced to **commercial-mvp-v0.5 CANDIDATE**.
- **No GG-02.0.1 approval** and no transfer to GG-02.1/Codex; current Stage Exit stays OPEN.
- Proposed next steps: (A) further depth in receiving workflow and client decision packet, (B) critical review of quote presentation on mobile, or (C) review recommendation with user without treating it as Stage Exit.
- Save in \`docs/gg-architecture\` only and verify GitHub commit contains no changes outside \`docs/\`.

## Evidence

- Official source: https://glossgurus.ru/ — public price list, materials section (including vinyl), business process.
- Versioned research: \`../commercial-v0.4/\` and \`../../../archives/GG-02/corrected-architecture-v0.3/\`.
- Existing CarKviz and Anton sources are linked from the prior commercial package.
- Scores and UX thresholds are product proposals, not measured outcomes.
