# Master-assisted quote workflow and receipts v0.5

**CANDIDATE / NOT IMPLEMENTED.** Defines a commercial workflow, not a chosen CRM, Telegram API or response SLA.

## Separate objects

- OrderDraft: editable car/services/material *intent* across Hero and ten service pages.
- QuoteRequest: immutable snapshot of a draft revision, contact preference, consent and scoped chosen work.
- DeliveryReceipt: verifiable acknowledgement from the receiving system.
- QuoteCase: specialist triage case with owner, conflict list and review progress.
- MasterProposal: versioned human-reviewed offer specifying complete scope and conditions.
- AgreedScope: later explicit customer/studio agreement after consultation/inspection, separate from submission.

## Suggested case progression

DRAFT → SENDING → (verified receipt) RECEIVED → TRIAGE → REVIEWING → QUOTED → CONSULTATION / INSPECTION → AGREED.

Branches:
- SENDING → DELIVERY_FAILED or DELIVERY_UNCERTAIN after timeout.
- REVIEWING → NEEDS_CUSTOMER_INFO → REVIEWING.
- QUOTED → CHANGES_REQUESTED → REVIEWING.
- Any active case → CLOSED / CANCELLED, retaining reason and history.

**Delivery timeout does not prove non-receipt**. Use idempotent retry and status check if receiving system supports it. Opening a messenger app does **not** establish that a message was sent.

## Master handoff (proposal, no customer data in GitHub)

| Field | Function |
|---|---|
| quoteCaseId, draftId, draftRevision, submittedAt | Auditable identity, stable edit/retry logic |
| Vehicle make/model/year and category confidence | Applicability; unsupported categories stay unknown |
| Selected services, procedure/part/quantity, package version | Full customer request without double charges |
| Visual choices and real material SKU if known | HEX vs stock distinction |
| Per-line price state + source version | Prevent treating public example as price |
| Compatibility and overlap flags | Specialist can resolve conflicts |
| Customer's stated unknowns / questions | Human diagnosis, not forced input |
| Optional photo only with appropriate consent | Visual help, not guaranteed AI proof |
| Protected contact and preferred channel | Reach customer, not publicly expose |
| Real delivery receipt and case owner | Confirm request is in workflow |

## Operator workflow: six essential actions

1. Receive actual case with verified transport receipt (do not invent reference numbers).
2. Assign owner; surface incomplete vehicle, material and overlap issues.
3. Confirm the actual commercial work and apply approved prices or request additional information.
4. Resolve package inclusion/compatibility; record any line changes as a new revision.
5. Send the reviewed proposal with conditions and an appropriate validity period after studio confirmation.
6. On consultation/inspection record agreed scope and price separately; changes later require explicit re-agreement.

## If only browser-side Telegram/email is possible

Present «Подготовить сообщение» and instructions to **send it in the other app**. Never show a fake "Заявка получена". A browser deep link, copied text or mailto action is not a server receipt.

## What "Phase 1 live receipt" would require (future, not authorized now)

A receiving endpoint or verified service/queue, protected storage, server-side validation, anti-spam/rate limits, request idempotency, status tracking, operator ownership, retry behavior and privacy terms. Do not state that any currently exists based on the demo CarKviz. A CRM integration is optional; no provider is selected.

## Customer-facing status / actions

| State | Copy | Next step |
|---|---|---|
| No reliable line pricing | «Вы выбрали N работ. Мастер уточнит стоимость.» | «Отправить на расчёт» |
| One or more PRELIMINARY | «Ориентир по рассчитанным работам X ₽; другие работы требуют оценки.» | «Запросить полный расчёт» |
| Pending send | «Отправляем заявку…» | No duplicate-click submission |
| Actual receipt confirmed | «Заявка получена» | Show real ID when issued, no unverified SLA |
| Delivery uncertain | «Не удалось подтвердить получение» | Check status or retry safely |
| Failed | «Заявка не отправлена. Ваш выбор сохранён.» | Retry / alternate honest channel |
| Master asks question | «Уточняем параметры заказа» | Respond via chosen channel |
| Individual offer ready | «Предварительный расчёт подготовлен» | View/confirm scope |
| Agreed in consultation | «Стоимость согласована» | Next studio-organized step |

## Privacy and failure controls

Store no real lead, phone number, photos, EXIF, customer messages or master notes in GitHub, URL query string or analytics. Validate incoming data and contact consent. Upload customer photo to AI only with scoped consent, third-party disclosure and retention policy approved. If receipt channel unavailable, **do not** promise automatic status notifications, reply times or booking.

## Acceptance in future engineering stage

Synthetic end-to-end: good receipt, invalid contact, double click, network timeout with uncertain delivery, deliberate service overlap, missing tariff, client photo disallowed, quote correction, phone keyboard. None of these live tests have been performed in GG-02.0.1.
