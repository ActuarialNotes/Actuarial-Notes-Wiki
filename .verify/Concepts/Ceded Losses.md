---
target: Concepts/Ceded Losses.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: definition and Ceded = Gross − Net vs Friedland Ch. 3/14; quota share net-to-gross ratio triangle and XOL retention checks vs Ch. 14 p.331; collectibility vs Ch. 3 fn 16 and Ch. 14 fn 81; both examples recomputed (1,500,000; 1,700,000; 1,920,000; +12.9%; net +8.5%)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 3 p.34 (PDF p.40); Ch. 14 pp.330-332 (PDF pp.336-338), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Agrees with Friedland Ch. 14 (quota share as a stable net-to-gross ratio; XOL large claims checked against retentions; uncollectible reinsurance). XOL layer formula and examples reproduce on recomputation. Treaty-terms-on-large-claims estimation of ceded and trend leverage are standard and consistent with Friedland's application of per-occurrence limits (Ch. 14 p.332).

## [F-001] The trend in an excess layer was stated without the effect of the layer's limit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Severity trend in an excess layer, second sentence
- claim: As every claim grows, the ceded losses grow faster than the gross losses and the net losses slower.
- evidence: Werner & Modlin Ch.6 p.118 (PDF p.130) state the ordering for excess losses with no upper limit, where 'the entire increase' on a claim above the limit falls in the excess layer. This page's layer has a limit, and a claim above its top adds nothing. Recomputed for a $1,000K excess of $500K treaty: claims of $2,600K, $2,400K and $900K cede $2,400K, and after a 10% trend $2,490K, a trend of 3.75%. The sources read do not state the exception in words.
- source_rank: 2
- proposed_action: Add 'unless enough claims have already exhausted the layer's limit'.
- applied: true
- fingerprint: c0f6cdd963f0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The exception for claims that have exhausted the layer's limit is added. It rests on the recomputation, since the source covers only a layer without an upper limit.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Ceded = gross - net compared with Friedland p.34; quota share ratio triangle with p.331 and Exhibit II Sheet 1, whose net-to-gross ratios are 0.700, 0.850 and 0.900 and constant across ages; excess of loss and checking large claims with p.331 and Exhibit II Sheet 2; ceded case outstanding by type of reinsurance with p.19; leveraged trend with Werner & Modlin p.118. Recomputed $1,500,000 and 30%; 20%, 30%, $600,000; $1,700K of $5,000K; $1,920K of $5,500K, 12.9%, $3,300K to $3,580K, 8.5%.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.2 p.19 (PDF p.25); Ch.3 p.34 and footnote 16 (PDF p.40); Ch.14 pp.330-332 and Exhibit II (PDF pp.336-338, 348-350), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.6 pp.117-118 (PDF pp.129-130), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Whole page re-read after its rewrite. One missing condition added. Medium: the examples are the page's own, and the layer formula is standard but not printed in these chapters.
