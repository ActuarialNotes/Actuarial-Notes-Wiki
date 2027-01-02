---
target: Concepts/Underwriting Changes.md
created: 2026-10-31
---

## [F-001] Ratio 30% to 5% stated as 'four times'
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: minor
- status: open
- locus: example 'Underwriting Tightening', answer bullet 2
- claim: a book containing four times as much high-hazard business
- evidence: The example's own figures: high-hazard share fell from 30% to 5% of premium; 30/5 = 6. Arithmetic (rank 5) falsifies 'four'.
- source_rank: 5
- proposed_action: Change 'four' to 'six' (done).
- applied: true
- fingerprint: 107847b89cf6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: 'four times' corrected to 'six times' (30% / 5%).

## [F-002] 'Berquist-Sherman does not address this' overlooks B-S data rearrangement
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 5
- claim: Berquist-Sherman does not address this. It corrects for changes in claims practice, not in the composition of the exposure.
- evidence: Friedland Ch. 13 pp. 283-284: Berquist and Sherman's first alternative is data selection and rearrangement, including dividing the data into more homogeneous groups 'when there have been changes in the composition of business by jurisdiction, coverage, class, territory, or size of risk'. Only the two quantitative B-S adjustments (case and paid) address claims practice.
- source_rank: 2
- proposed_action: Qualify as 'the Berquist-Sherman case and paid adjustments do not address this'; the segmenting response the bullet recommends is itself Berquist-Sherman's.
- applied: false
- fingerprint: dbcd69c6fc75

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: definition and mix mechanism vs Ch. 4 p. 47 and Ch. 7 product-mix example; a priori adjustment vs Ch. 8 p. 137; segmenting vs Ch. 13; average-premium evidence vs W&M Ch. 5; both examples recomputed (74%, -19%, +17 pts; 30/5 = 6)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 4 p. 47 (underwriting executive questions); Ch. 7 pp. 103-105 (product mix); Ch. 8 p. 137 (adjust a priori for pricing/underwriting changes); Ch. 13 pp. 283-284, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 p. 82 (distributional changes, average premium); Ch. 6 p. 110 (distributional changes in loss trend), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One arithmetic slip fixed (F-001); one minor attribution finding open (F-002). The 'new business penalty' and 'loosening is the more dangerous direction' are general knowledge, not found in either text.

## [F-003] A change between two years is called a fitted trend
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Example 2, title and third bullet
- claim: What trend does a fit from 2020 to 2024 imply? The answer given is -2.6%.
- evidence: (0.045/0.050)^(1/4) - 1 = -2.6% uses only the first and last years. Werner & Modlin Ch.6 p.110 (PDF p.122) say trend is measured 'by fitting curves to historical data', most often by linear or exponential regression. An exponential regression on the five frequencies gives -3.1%.
- source_rank: 2
- proposed_action: Ask for the trend the 2020 and 2024 frequencies imply, and drop 'fitted' from the third bullet.
- applied: true
- fingerprint: ea1739f30f8d

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The title now asks for the annual trend the 2020 and 2024 frequencies imply, and the third bullet says 'that trend'. The answer of -2.6% is right for that question.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The page no longer mentions the Berquist-Sherman method.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: What underwriting guidelines decide, how a change in them reaches losses, mix and development, and which technique Friedland prefers after one. Recomputed 30%/5% = 6, -2.6% and 0.974^3 = 0.924, and the regression trend of -3.1%.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 p.42 (PDF p.48); Ch.4 p.47 (PDF p.53); Ch.7 pp.103-105 (PDF pp.109-111); Ch.8 p.137 (PDF p.143); Ch.13 pp.283-284 (PDF pp.289-290), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.2 pp.16-17 (PDF pp.28-29); Ch.5 p.82 (PDF p.94); Ch.6 p.110 (PDF p.122); Ch.14 p.264 (PDF p.276), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: The closing section on underwriting and pricing is the page's own summary, apart from underwriting guidelines deciding which risks are accepted. The examples are the page's own.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Split paragraph: policy year against Friedland p.42 (PDF p.48), homogeneous groups against p.283 (PDF p.289), response to claim ratios against p.101 (PDF p.107), expected claims after a change against p.137 (PDF p.143). Claims the tidy did not change stand on the earlier pass of 2027-01-02, run 2027-01-02T03:00Z/6066, and were not re-checked here.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 p.42 (PDF p.48); Ch.4 p.47 (PDF p.53); Ch.7 pp.103-105 (PDF pp.109-111); Ch.8 p.137 (PDF p.143); Ch.13 pp.283-284 (PDF pp.289-290), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.2 pp.16-17 (PDF pp.28-29); Ch.5 p.82 (PDF p.94); Ch.6 p.110 (PDF p.122); Ch.14 p.264 (PDF p.276), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Paragraphs were split with no sentence changed. Of Werner & Modlin only p.110 (PDF p.122) was reopened.
