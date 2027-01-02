---
target: Concepts/Exposure Trend.md
created: 2026-09-12
---

## [F-001] Wrong trend factors make the stated net pure premium trend 7.7% instead of 7.4%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- severity: major
- status: open
- locus: Example 1 'Net Pure Premium Trend in Workers Compensation' and Example 2, answer blocks
- claim: The page gave 1.03^2.5 = 1.0764 (trended payroll $53,820,000), 1.06^2.5 = 1.1593 (trended losses $1,854,880), projected PP per $100 = $3.446, and net trend 1.1593/1.0764 = 1.0770 = +7.7% over 2.5 years, 'about 3.0% a year'. Example 2 then used $3.710 against $3.446.
- evidence: Independent recomputation (P5, falsifying): 1.03^2.5 = 1.0766966 (not 1.0764) and 1.06^2.5 = 1.1568170 (not 1.1593 — the same mis-exponentiation appears on Concepts/Pure Premium.md). Trended payroll = $53,834,830 (shown as $53,835,000), trended losses = $1,850,907 ($1,600,000 x 1.1568 = $1,850,880), projected PP per $100 = 1,850,880/538,350 = $3.4381. The net trend is exactly (1.06/1.03)^2.5 = 1.0291262^2.5 = 1.074411, i.e. +7.44% over 2.5 years and 2.91% a year, not +7.7%/3.0%. Example 2's +7.7% is separately correct because that ratio is exactly 1.03^2.5 = 1.0767, but its inputs were wrong ($3.702 vs $3.438). Method confirmed against Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 4 pp. 61-62 (PDF pp. 73-74, EXPOSURE TREND) and Ch. 6 p. 119 (PDF p. 131), which states the projected loss measure 'needs to be compared to exposures that have been projected to future levels using the selected exposure trend'.
- source_rank: 5
- proposed_action: Replace 1.0764/1.1593 with 1.0767/1.1568 and restate the derived figures: $53,835,000, $1,850,880, $3.438, 1.0744, +7.4%, ~2.9%/yr, $3.702.
- applied: true
- fingerprint: b530d2862e25

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- resolves: F-001
- status: resolved
- note: Corrected in this pass; both examples now recompute exactly. Example 2's +7.7% is unchanged and is now reproduced by $3.702/$3.438 - 1 = 7.68%.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: Recomputed both examples from scratch before reading the answers, which is what surfaced F-001 (resolved in this pass): 1.03^2.5 = 1.0766966, 1.06^2.5 = 1.1568170, trended payroll $53,835K, trended losses $1,850,880, projected PP per $100 = $3.4381, net trend (1.06/1.03)^2.5 = 1.074411 = +7.44% over 2.5 years = 2.91%/yr; second example $3.7018 vs $3.4381 = +7.68%, which is exactly 1.03^2.5. Definition checked against Werner Ch. 4 p. 61: 'For some lines of business, the exposure measure used is sensitive to time-related influences such as inflation. For example, payroll and sales revenue' — and the internal-data / industry-index (average wage index) sources the page cites are Werner's. The pure-premium-method bullet is Werner Ch. 6 p. 119: the projected loss measure 'needs to be compared to exposures that have been projected to future levels using the selected exposure trend'; the loss-ratio-method counterpart (the effect entering through average premium instead) is on the same page. Links, embed and LaTeX clean.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 4 pp. 61-62 (PDF pp. 73-74), EXPOSURE TREND, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 pp. 119-120 (PDF pp. 131-132), Coordinating Exposure, Premium and Loss Trends, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: New WC bullet diffed against App. D p.D-1 and the Premium exhibit (p.D-6): col.(3) = [1 + (2 next row)] x (3 next row), 2016 = 1.000 (recomputed 1.035, 1.035 x 1.042 = 1.078, x1.037 = 1.118); col.(4) 6.1% expected wage change; col.(5) composite exposure trend. Whole page re-read; both examples recomputed (1.03^2.5 = 1.0767, 1.06^2.5 = 1.1568, $3.438, 1.0744, $3.702, +7.7%).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 4 pp. 61-62 (PDF pp. 73-74); Ch. 6 pp. 119-120 (PDF pp. 131-132); App. D pp. D-1-D-2, D-6 (PDF pp. 394-395, 399), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Clean pass on the addition; the rest unchanged since the 2026-09-12 pass.

## [F-002] Inflation in the exposure base is called premium trend under the loss ratio method
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: section 'Exposure trend in the loss ratio method', first sentence
- claim: Under the loss ratio method the effect enters through premium trend instead.
- evidence: Werner & Modlin keep the two apart. Ch.5 pp.81-82 (PDF pp.93-94) call growth in premium from an inflation-sensitive exposure base exposure trend, and premium trend the change from shifts in the policies written. App. D p.D-1 (PDF p.394), a loss ratio indication, adjusts the premium 'to account for exposure trend'. The Premium Trend page makes the same distinction.
- source_rank: 2
- proposed_action: Say the effect enters through the premium.
- applied: true
- fingerprint: d7dd4845b331

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now reads 'the effect enters through the premium instead.' The explanation after it is unchanged.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Inflation-sensitive bases and sources of the trend against Ch.4 p.61 and Ch.5 pp.81-82; amount of insurance as inflation-sensitive against Ch.6 p.98; projected exposures in the pure premium method against Ch.6 p.119; the workers compensation factors against App. D p.D-1 and the exhibit on p.D-6 (1.035, 1.078, 1.118 reproduced). Recomputed: $53,834,795, $1,850,907, $3.438, 1.0744 and 2.9% a year; 1.0506 and 1.0769; $3.702 and 7.7%.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.4 pp.61-62 (PDF pp.73-74); Ch.5 pp.81-82 (PDF pp.93-94); Ch.6 pp.98, 119-120 (PDF pp.110, 131-132); App. D pp.D-1 to D-2, D-6 (PDF pp.394-395, 399), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One minor finding opened, fixed and closed. Medium: the examples are the page's own, and the net trend formula is algebra, not a formula Werner & Modlin print.
