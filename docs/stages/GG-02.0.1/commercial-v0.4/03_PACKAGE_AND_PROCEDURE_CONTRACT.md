# Packages / procedures — commercial domain contract, version 0.4

**STATUS CANDIDATE / NOT CLIENT APPROVED**. No implicit line-items inferred from marketing texts. A package is an explicit commercial offer with confirmed composition, not a visual group of buttons.

## Proposed canonical commercial entities (not production API)

\`\`\`ts
type ServiceId = 'body-wrap'|'restyle'|'tint'|'glass-protection'|'wash'
  |'interior-clean'|'polish'|'interior-film'|'dechrome'|'care';
type Evidence = 'official-public-example'|'client-confirmed'|'derived-editorial'|'hypothesis';
type Procedure = {
  id: string;             // stable; only after verification
  serviceId: ServiceId;
  title: string;          // source naming
  scopeModel: 'vehicle'|'parts'|'glass-zone'|'salon-zone'|'units';
  materialRequired: boolean;
  pricingEligibility: 'unverified'|'reference-only'|'client-confirmed';
  evidence: Evidence;
};
type PackageDefinition = {
  id: string;
  serviceId: ServiceId;
  title: string;
  version: string;
  includes: Array<{
    procedureId: string; parts: string[];
    quantity?: number;
    inclusion: 'confirmed'|'proposed'|'unknown';
  }>;
  optionalExtras: string[];
  excludes?: string[];
  dependencies?: string[];
  vehicleCategories?: string[];
  source: {url: string; checkedAt: string; approvedBy?: string};
  status: 'unverified'|'client-confirmed'|'retired';
};
\`\`\`

## Portfolio families and preliminary inclusions

| Domain / ID proposal | Existing visible variants | Candidate included procedures | Product handling |
|---|---|---|---|
| \`body-wrap\` | hood / risk-areas / full-body in Anton's \`body-wrap.json\` | hood = hood; risk areas = hood + headlights + front fenders + bumper + front pillars + front roof edge + mirrors; full body = further parts | **Package definitions from Anton are examples**. Client must confirm mapping of headlights and detail scope. The official price page states the risk-set includes hood/headlights/fenders/bumper/pillars/vulnerable roof/mirrors, but exact dimensions vary per vehicle. |
| \`restyle\` | gloss/satin/matte + color preview, part/full intent | **No authoritative decorative-vinyl package content** | Keep service request / consultation. Do not manufacture a package from film color. PPF 220k/280k must remain distinct. |
| \`tint\` | front sides, rear hemisphere, windshield; regular/athermal / film brand | rear hemisphere = group of rear side glass + rear windshield; separate windows not additive inside the confirmed package | Shade / transparency / illumination are preview settings; family & brand are commercial. LLumar AIR 80/90 != ordinary LLumar tint. |
| \`glass-protection\` | windshield / panoramic roof | protected glass zone and material | Antigravel headlight protection in body-wrap is not automatically another glass-protection package. |
| \`wash\` | complex / detail; other individually listed operations | Complex: 3-phase wash + interior wet wipe/vacuum; detailing: includes wax, bitumen cleaning, wheel and arch cleaning + wet cleaning / vacuum (per official textual description) | Definitions must be client-approved with proper package SKU, method, and which auxiliary procedures count as included vs additional. |
| \`interior-clean\` | full salon chemical clean; ozonation listed separately | only specific commercial service chosen | Do not infer ozonation, leather conditioner or leather ceramic included. |
| \`polish\` | soft / abrasive polish; body ceramic separately | one verified method or consultation; ceramic separate line unless an approved combined package | Washing or paint prep costs must not be inferred as included in both. |
| \`interior-film\` | protective wrap for screens/plastics | customer-defined elements or client-cataloged pack | Exact number/geometry is unknown. |
| \`dechrome\` | exterior chrome work; full vs selected parts as UX | one canonical procedure per non-overlapping scope | Full and separate parts cannot both bill the same area. |
| \`care\` | anti-rain / leather conditioner / leather ceramic / PDR | independent items; no proven bundle | PDR is specialist diagnosis, not visually predicted price. |

## Exact deduplication identities

Do **not** treat \`serviceId\` alone as commercial identity. Suggested identity:

\`\`\`text
CommercialWorkIdentity =
  procedureId + normalizedSurface/PartSet + materialTechnology? + packageLineage?
\`\`\`

- Stable \`itemId\` is used for editing the *same* customer choice across pages, unrelated to its order in an array.
- \`scopeSignature\` must normalize synonyms (e.g., «лобовое», «ветровое стекло») but preserve meaningful different surfaces.
- Distinct procedure IDs on same part can coexist provisionally (tint vs protection), marked for **compatibility manual review**.
- Visual color hex, preview slider position, demo photo, day/evening and selected UI tab never determine a billable procedure by themselves.
- Package data is versioned. A content change triggers \`stale\` pricing, not silent re-inclusion.
- Package overlap: If a chosen package contains an already-selected independent job, show an explicit resolution (included in package / keep only separate excluded-zone work / request specialist). No unapproved proportional subtraction.

## Constraints and content governance

- Every \`PackageDefinition\` requires a named official/verified source or client's approval. Marketing claims alone do not supply missing part IDs, labor quantities or exact SKU.
- An offer or promotion has a separate \`Campaign\` entity with dates, conditions and conflicts. No automatic free work or zero charge unless validated.
- Prerequisites (removing old film, detailing wash, substrate condition) are not auto-included/charged unless the selected service's confirmed package says so.
- The product may accept **requests for non-catalog options** as a manual note, without inventing an eleventh product route.
- The commercial schema must support per-service source evidence; show user the reason for a manual assessment rather than a false zero.

## Unresolved package sign-off questions

1. Does **risk-areas PPF** include headlights exactly as Anton's scope indicates, and if so, does it subsume all separately offered headlight coating?
2. Which clear/matte/colored protective films are physically available, and which are PVC vinyl vs TPU/PU PPF?
3. Is old-film removal charged separately or included in certain replacement wraps?
4. Are inside/outside glass protection and tint options physically compatible? Are warranties different?
5. Does detailing wash include disc cleanup as a separately named procedure or only routine cleaning? Difference from body chemical cleaning?
6. What exactly is included in soft/abrasive polish, ceramic body prep, interior wet cleaning and ozonation?
7. Are full dechrome and spot dechrome independent offers or only estimates after inspection?
8. What are current campaign expiry dates and eligibility, including gifts that duplicate selected work?

*Source evidence:* official https://glossgurus.ru/ categories, descriptions, price page; Anton's source files; decisions from GG-02.0.1 v0.3. This file records design contracts, **not legally/financially binding commercial offers**.
