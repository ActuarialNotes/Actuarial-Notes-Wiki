---
target: Concepts/Incurred Losses.md
created: 2026-10-31
---

## [F-001] Claim count triangle is one way, not the only way, to split pure IBNR from IBNER
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: Example 'Reported Development and IBNR', answer, line 46
- claim: Splitting the two requires a claim count triangle — develop counts to ultimate, subtract reported counts, and value the unreported claims at an expected severity.
- evidence: Friedland Ch.17 p.389 (PDF 395) gives the counts-times-severity test as 'One method'; footnote 92 adds report year analysis, frequency-severity techniques, other approaches, and judgment.
- source_rank: 2
- proposed_action: Present the count method as one approach. Needs rewording — left for an author.
- applied: false
- fingerprint: 2218f36f752c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: 'Reported' vs 'incurred' terminology and its reason vs p.15; CY incurred = CY paid + change in case and IBNR vs p.392 and fn.99; downward reported development (case above settlement, recoveries in the data) vs p.52; case-adequacy distortion and Berquist-Sherman remedy vs Ch.13; both examples recomputed independently (1,080,000; 280,000; diagonal factors above each column's history) — agree.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Ch.1 p.15 (PDF 21); Ch.5 p.52 (PDF 58); Ch.13; Ch.17 p.392 incl. fn.99 (PDF 398), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Checks against Friedland. One minor finding open: the claim count triangle is presented as the only way to split IBNR.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The page no longer says that splitting IBNR requires a claim count triangle. It only defines pure IBNR and IBNER.

## [F-002] Both parts of reported claims were said always to be net of the same recoveries
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: bullets under the formula, 'Both are net of the same recoveries'
- claim: Both are net of the same recoveries, such as deductibles.
- evidence: Friedland Ch.3 p.33 (PDF p.39): 'Some insurers establish a case outstanding net of the deductible while other insurers do not consider the deductible in the establishment of the case outstanding.' On p.372 (PDF p.378) her sample insurer leaves salvage and subrogation out of case outstanding though recoveries are in its claims data.
- source_rank: 2
- proposed_action: Say that both must be net for reported claims to be net, and that insurers differ.
- applied: true
- fingerprint: 9c11fe7d0084

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The bullet now says net reported claims need both amounts net, and that insurers differ on the deductible (Friedland p.33).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Reported claims, the case incurred name and exclusion of IBNR compared with Friedland pp.15 and 36; finance and actuarial meanings and Schedule P with p.36 and footnote 17; IBNR identities with pp.14 and 80; faster emergence, leverage and the case adequacy assumption with pp.96-102; downward development with pp.52 and 372. Recomputed $800,000, $1,080,000, $280,000.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 p.15 (PDF p.21); Ch.2 pp.23-25 (PDF pp.29-31); Ch.3 pp.33, 36 (PDF pp.39, 42); Ch.5 p.52 (PDF p.58), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Part 3 introduction p.80 (PDF p.86); Ch.7 pp.96-102 (PDF pp.102-108); Ch.13 pp.285-286 (PDF pp.291-292); Ch.16 p.372 (PDF p.378); Ch.17 p.392 and footnote 99 (PDF p.398), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Whole page re-read after its rewrite. One minor error corrected and one older finding closed. Medium: the example is the page's own.
