---
target: Concepts/Development Triangle.md
created: 2026-10-31
---

## [F-001] Development triangles are not always cumulative
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: lead, line 14
- claim: Development Triangle is the fundamental data structure of reserving: cumulative amounts arranged with cohorts as rows...
- evidence: Friedland Ch.5 p.51 (PDF 57): 'A development triangle is a table that shows changes in the value of various cohorts over time'; p.61 (PDF 67) lists 'Incremental paid claims' among the common triangle types, and Ch.12 builds an incremental paid triangle.
- source_rank: 2
- proposed_action: Delete 'cumulative' from the definition; the formula bullet that follows is explicitly about cumulative cells and stays.
- applied: true
- fingerprint: c008891009e7

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: 'cumulative' deleted from the lead in this change.

## [F-002] Unsourced overclaim: every reserving distortion is one of three assumptions failing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 6, line 25
- claim: Every reserving distortion on the syllabus is one of these three failing.
- evidence: Friedland states the development technique's assumption as 'the reporting and payment of future claims will be similar to the patterns observed in the past' (Ch.7 p.95, PDF 101), and treats changes in mix, case adequacy, settlement, claim ratios, retentions and reinsurance one by one (Ch.7 'Influence of a Changing Environment', Ch.13, Ch.15). She does not state the three-assumption reduction or that it exhausts the distortions.
- source_rank: 2
- proposed_action: Remove the sentence, or source it.
- applied: false
- fingerprint: abd56e92aa23

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Rows, columns, diagonals and age measured from the start of the cohort vs pp.52-54; orientation vs p.54; interval choice (monthly/quarterly/semi-annual; credibility and stability) vs p.61; data bases and ratio triangles vs p.61; diagnostic use vs Ch.6; volume-weighted age-to-age formula vs Ch.7; both examples recomputed independently (1.500/1.150/1.040; column growth 10%, 18%, 19%; +12%/+11%/+12% diagonal lift) — agree.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Ch.5 pp.51-62 (PDF 57-68); Ch.6 (PDF 69-83); Ch.7 pp.84-95 (PDF 90-101), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Checks against Friedland. One wording fix applied (triangles can be incremental). One minor finding open (an unsourced overclaim).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/4562
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Writer's additions read against the pages they cite: incremental triangle built from transactions by AY row and calendar period, cumulative = running sum (Tables 6-8, PDF 61-62); diagonals built by adding each year's calendar-period payments to the prior diagonal (PDF 63); interval chosen for credibility/stability (PDF 67); AY factor at 12 months as average of accident-month factors and exposure growth making the average occurrence date non-comparable (PDF 102-103); Berquist-Sherman accident quarters when exposure growth changes markedly (PDF 289). The direction (growth -> later average date -> historical factors understate) is not stated by Friedland; recomputed from her accident-month model (reporting linear to 24 months: even exposure CDF12 = 3.69, exposure weights rising with month CDF12 = 5.14, so the historical factor understates) — accepted as a one-step consequence of her stated mechanism, not a quotation. Both examples recomputed (1.500/1.150/1.040; 10/18/19%; +12/+11/+12%).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch.5 pp.54-57, 61 (PDF 60-63, 67); Ch.7 pp.96-97 (PDF 102-103); Ch.13 p.283 (PDF 289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Additions check against Friedland Ch.5, 7 and 13. F-002 (three-assumption overclaim) still open and unchanged.

## [F-003] A change down a column is given only three possible causes
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: section 'Rows, columns and diagonals', item 2
- claim: A change down a column is a change in cost level, mix or volume.
- evidence: Friedland Ch.6 p.75 (PDF p.81) reads a change down a column of average case outstanding as a possible change in case adequacy: 'an increasing pattern down the column is an indicator of possible strengthening in the case outstanding'. Page 72 (PDF p.78) reads a rise down the closed-to-reported columns as faster settlement. The page's own next item names case adequacy and settlement speed.
- source_rank: 2
- proposed_action: Say the change 'can be' one of the three.
- applied: true
- fingerprint: 89eed72022fd

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The sentence now says a change down a column 'can be' a change in cost level, mix or volume. Item 3 covers adequacy and settlement speed.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence is deleted. Friedland Ch.7 p.96 (PDF p.102) also names a distortion outside the three assumptions: 'If the volume of data is not sufficient, large claims could greatly distort the age-to-age factors, the projection of ultimate claims, and finally the estimate of unpaid claims'.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read against Ch.5: definition, age from the start of the cohort, rows, diagonals and columns (pp.51-54), building the incremental and cumulative triangles and leaving out unreported claims (pp.55-57), triangle types and ratio triangles (pp.61-62), choice of interval (p.61). Volume-weighted factor against Ch.7 p.87. Accident-month average and late-year exposure growth against Ch.7 pp.96-97, and accident quarters against Ch.13 p.283. Recomputed the three examples: row factors 1.500, 1.150, 1.040; column growth 10%, 18%, 19%; diagonal lifts 1.121, 1.112, 1.123; 10,200/6,800 = 1.500.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.5 pp.51-62 (PDF pp.57-68); Ch.6 pp.65-76 (PDF pp.71-82); Ch.7 pp.84-97 (PDF pp.90-103); Ch.13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: One minor finding opened and fixed, and F-002 closed. Medium: the examples are the page's own, and Friedland says late-year exposure growth makes the average date non-comparable without stating the direction, which the page derives.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Split paragraph on exposure growth and accident months against Friedland pp.96-97 (PDF pp.102-103) and accident quarters against p.283 (PDF p.289). Claims the tidy did not change stand on the earlier pass of 2027-01-02, run 2027-01-02T03:00Z/6066, and were not re-checked here.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.5 pp.51-62 (PDF pp.57-68); Ch.6 pp.65-76 (PDF pp.71-82); Ch.7 pp.84-97 (PDF pp.90-103); Ch.13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Paragraphs were split with no sentence changed. The other Friedland chapters cited were not reopened.
