---
target: Concepts/Report Year.md
created: 2026-09-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: Definition diffed against Friedland p.42 ('report year 2008 consists of all claims with report dates in 2008') and Werner p.44; the claims-made link confirmed at Friedland p.42 ('coverage may be dependent on the date on which the claim is reported') and Werner p.44; 'no pure IBNR, all development is IBNER' is Friedland p.43 ('techniques based on claims aggregated by report year only measure development on known claims and not pure IBNR'); the severity-study rationale is Friedland p.42 ('the number of claims is fixed at the close of the year... substitutes a known quantity for an estimate'); the coverage-trigger example checked against Werner Ch. 16 pp.317-318; example 2 recomputed independently - 6,150,000/820 = 7,500, 8,500,000/940 = 9,042.6 (printed 9,043), +20.6% severity move, and (8,500,000 - 120 x 4,000)/820 = 8,020,000/820 = 9,780. No findings.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 3rd ed. 2010), Ch. 3 pp.42-43 (PDF pp.48-49), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 3 p.44 (PDF p.56), Ch. 6 p.93 (PDF p.105), Ch. 16 pp.313-318 (PDF pp.325-330), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition against Friedland p.42 and Werner & Modlin pp.44, 92; report lag and settlement lag against Werner & Modlin p.312; both sums over L(Y, i) and the row and diagonal reading against p.313; retroactive date against p.318; fixed claim count and its exception for claims not yet recorded, stability, and the lack of pure IBNR against Friedland pp.42-43; case outstanding technique against p.265; Berquist and Sherman's report year substitution against p.283; average severity definitions against Friedland Table 11. Recomputed: 80 days and 19 months; coverage of the three claims; 6,150,000/820 = 7,500; 7,380,000/820 = 9,000; 20%.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.42-43 (PDF pp.48-49); Ch.6 p.72 (PDF p.78); Ch.12 p.265 (PDF p.271); Ch.13 p.283 (PDF p.289), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.3 p.44 (PDF p.56); Ch.6 pp.92-93 (PDF pp.104-105); Ch.16 pp.312-318 (PDF pp.324-330), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: No issues found. Medium: the examples are the page's own. Both earlier sources were reopened and are cited at their current addresses, which hold the same files.
