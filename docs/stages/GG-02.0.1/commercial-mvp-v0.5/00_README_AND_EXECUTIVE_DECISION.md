# GG-02.0.1 — Commercial MVP & Preliminary Quotes v0.5

**Status:** CANDIDATE / STAGE OPEN / NOT APPROVED  
**Date:** 2026-12-15  
**Scope:** UX/product architecture; no software release, no Codex, no changes to website code, no automatic DIS Stage Exit.

## Executive conclusion (proposal, not approval)

**Prefer a progressively enabled HYBRID workflow**: a single OrderDraft and quote request, mandatory specialist review for unverified lines, automated **preliminary** prices only for verified lines with approved applicability. **Phase 1 can operate entirely with manual quotes**, while maintaining the same data structures and UX for later progressive pricing. This is not the same as promising instant prices for every service.

### Three options

- **A — Full master quote:** Customer selects services and submits complete request; master responds with an estimate. Strong fidelity to actual commercial process; little immediate price feedback.
- **B — Partial instant calculation:** The customer sees a numerical subtotal for known lines and a pending/manual flag for others. Easy to misread as order total; weaker tracking of next actions if no specialist workflow.
- **C — Hybrid workflow (recommended candidate):** One quote case aggregates source-aware per-line states. Instant provisional prices are optional and conditional; manual/review lines create explicit tasks for master. Specialist returns a quote for the *entire scoped request*. A separate later event marks final commercial agreement after consultation/inspection.

**Phase distinction:** Hybrid is an architecture and service process; it does **not** require automatic price calculation on launch. In phase 1, all lines can be manual while the receipt and master workflow already use the same OrderDraft.

## Authority and evidence

- Official website (checked 2026-12-15): https://glossgurus.ru/ , https://glossgurus.ru/#price — site gives cost examples, describes preliminary consultation, car inspection and agreement on price before work, with exceptions for hidden defects. *Published website number != client-specific, approved executable tariff.*
- Existing commercial research: [v0.4 source/price/material register](../commercial-v0.4/02_SOURCE_PRICE_AND_MATERIAL_REGISTER.md), [v0.4 commercial matrix](../commercial-v0.4/01_TEN_SERVICE_COMMERCIAL_MATRIX.md), [v0.4 overlap rules](../commercial-v0.4/05_COMPATIBILITY_DEDUPLICATION.md).
- Prior architecture: [OrderDraft v0.3](../../../archives/GG-02/corrected-architecture-v0.3/03_ORDER_DRAFT_V03.md), [pricing v0.3](../../../archives/GG-02/corrected-architecture-v0.3/05_PRICING_AND_MIXED_ORDERS.md).
- Source clarification: **Official website explicitly lists "Виниловые пленки"** for color change with broad textures, typically ordered, while **the checked price catalogue does not establish a separate pricing formula for decorative PVC vinyl**. Protect PPF/matte/colored protective prices from misapplication. This nuance refines rather than cancels v0.4.
- All workflows, UX copy, feature flags, operational responsibilities and pass/fail gates in v0.5 are **proposals** unless they directly restate a source fact or earlier approved UX principle.

## Navigation

1. [01 — Three-model comparison and selection criteria](./01_THREE_MODELS_DECISION_MATRIX.md)
2. [02 — User journeys, ten service configurations, mobile](./02_END_TO_END_UX_AND_MOBILE.md)
3. [03 — Price confidence, eligibility and presentation](./03_PRICE_TRUST_ENGINE.md)
4. [04 — Master review, real receipt and hand-off](./04_MASTER_CASE_AND_RECEIPTS.md)
5. [05 — OrderDraft, events and feature-rollout boundary](./05_DATA_CONTRACT_AND_PHASES.md)
6. [06 — Adversarial audit, open questions, DIS checkpoint](./06_CRITICAL_AUDIT_AND_GATE.md)
7. [07 — Decision review board](./MVP_DECISION_BOARD.html)

## Non-negotiable boundaries

- Service landing embedded selector works without gate; Hero launches general quiz. Same draft, consistent line identities, no duplicate charge, no forced AI/photo upload, mobile-first.
- Preview **does not imply commitment to buy**.
- A successful **send button click is not a successful submission**; only real transport acknowledgement can transition to RECEIVED.
- Master estimate != client approved final price != money charged.
- Do not create price when required inputs, category map, material family, package contents, effective tariff and client validation are unavailable.
- Only docs in branch \`docs/gg-architecture\`; public repo, so do not commit customer names, phone numbers, photos, real leads, secrets, confidential contracts.
