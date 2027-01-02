---
target: Concepts/Case Reserves.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: Definition (claims department/adjusters' estimates on known, reported claims; excludes future development) vs p.14; reported = paid + case vs p.15; IBNR = ultimate - reported and unpaid = case + IBNR vs p.80; Berquist-Sherman case-adequacy restatement vs Ch.13; example recomputed independently (1,000,000; 1,500,000; 500,000) — agrees.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Ch.1 p.14 (PDF 20); Ch.2 'Overview' p.17 (PDF 23); Part 3 intro pp.79-80 (PDF 85-86); Ch.13 pp.284-290 (PDF 290-296), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Clean. Every statement checks against Friedland.

## [F-001] The paid-to-reported gap was called the usual sign of a case adequacy change
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Case adequacy and development, 'the usual sign'
- claim: A large gap between the paid and reported projections is the usual sign.
- evidence: Friedland Ch.13 pp.285-286 (PDF pp.291-292) names several tests, and the one Berquist and Sherman relied on compares 'the annual trend rates ... of the average case outstanding and the average paid claims on closed counts'. A gap between the projections can also come from a change in settlement rate. The CAS Spring 2017 Q26 sample answers also read it as a large claim reported and not yet paid.
- source_rank: 2
- proposed_action: Name both signs and call neither the usual one.
- applied: true
- fingerprint: ef5a21fe8617

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The sentence now gives the gap between the projections and average case outstanding growing faster than average paid claims as signs of a change (Friedland pp.285-286).

## [F-002] The case outstanding technique was said to leave out pure IBNR
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Case adequacy and development, last paragraph
- claim: It estimates the development on known claims but not the pure IBNR, and suits data with no pure IBNR.
- evidence: Friedland Ch.12 p.265 (PDF p.271) gives the assumption as 'claims activity related to IBNR is related consistently to claims already reported', and calls the method appropriate for lines 'for which most of the claims are reported in the first accident period'. Her U.S. Industry Auto example (p.267, PDF p.273) takes the whole IBNR from it, as projected ultimate claims less reported claims.
- source_rank: 2
- proposed_action: State the assumption in Friedland's terms and say the technique suits data with little pure IBNR.
- applied: true
- fingerprint: 48ecd50b9bf1

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now states Friedland's assumption (p.265) and says the technique suits data with little pure IBNR.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition, who sets case reserves, exclusion of future development, and reported less paid compared with Friedland pp.14-15 and 17; unpaid = case outstanding + IBNR and IBNR = ultimate - reported with p.80; formula and tabular reserves and the five bases, including the $1M, 80%/20% example, with pp.18-19; salvage and claim expense practices with p.19; strengthening and overstatement with pp.101-102; Berquist-Sherman with p.286; case outstanding technique with p.265. Recomputed $900, $1,200 and $200,000.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 pp.14-15 (PDF pp.20-21); Ch.2 pp.17-19 (PDF pp.23-25); Part 3 introduction pp.79-80 (PDF pp.85-86), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 pp.101-102 (PDF pp.107-108); Ch.12 pp.265-267 (PDF pp.271-273); Ch.13 pp.284-290 (PDF pp.290-296), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2017, sample answers and examiner's report, Q26, PDF pp.95-96, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf
- note: Whole page re-read after its rewrite. Two minor wording errors corrected. Medium: the triangle example is the page's own.
