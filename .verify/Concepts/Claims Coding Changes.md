---
target: Concepts/Claims Coding Changes.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: definition and the count-definition items vs Ch. 4 and Ch. 6 p. 76 ('A change in the definition of claim counts can have a significant consequence ... on estimation techniques that rely on the number of claims'); management-interview role vs Ch. 4; example 2 arithmetic recomputed (severities 4,500/4,612/4,670/3,492; +39% counts, +4% losses, -25% severity); links resolve
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 4 pp. 46 (claims Qs 7-9: claimant vs accident, per coverage, reopened claims), 48 (data-processing Q5 coding procedures, Q10 claimant vs occurrence); Ch. 6 pp. 74, 76 (reopened, CNP, consistent claim-count definitions); Ch. 13 p. 283 (exposures instead of counts after a change in claim definition), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Claims about segment-level vs total effects and the order of remedies are reasoning not stated in Friedland; nothing contradicts it. Friedland's own alternative for a changed claim definition (use earned exposures instead of counts, Ch. 13 p. 283) is not mentioned — an omission, not an error.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Questions on claim counts, coverages and reopened claims compared with Friedland Ch.4; reopened claims and a fall in closed counts across a row with Ch.6 p.70; distortion of frequency and severity with Ch.11 p.213; exposures in place of counts with Ch.13 p.283. Recomputed: severities 4,500, 4,612, 4,670 and 3,492, the 39% and 4% changes. Links and LaTeX checked.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30, 2010), Ch.4 pp.46, 48 (PDF 52, 54); Ch.6 pp.70-71, 73-76 (PDF 76-77, 79-82); Ch.11 p.213 (PDF 219); Ch.13 p.283 (PDF 289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Content Outline v.1 (1 December 2026, effective April/May 2027), pp.3-6, task B.3.1, sha256:870a25f62582a69a104daedc6d67c28710ee8e31e4d2f79f22c6186ad192d9eb — https://www.casact.org/sites/default/files/2026-03/Exam_5_CO_2026_Fall.pdf
- note: No errors found. The worked example is the page's own.
