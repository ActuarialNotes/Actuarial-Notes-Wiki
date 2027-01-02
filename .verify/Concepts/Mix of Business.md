---
target: Concepts/Mix of Business.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: reserving claims vs Friedland Ch. 7 pp. 103-105 (mix shift toward slower-developing commercial auto -> development technique falls short) and Ch. 13 (split into homogeneous groups); ratemaking premium-trend claim vs W&M Ch. 5 p. 82; both examples recomputed (65.0%/72.5%; 1.215/1.3525)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 4 pp. 44, 47 (classes of business; mix questions); Ch. 6 p. 75 (type of claims changing); Ch. 7 pp. 103-105 (changing product mix); Chs. 8-10 product-mix sections; Ch. 13 p. 283 (homogeneous groups); Ch. 15 p. 349, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 p. 82 (distributional changes -> premium trend); Ch. 6 p. 110 (distributional changes affect frequency and severity), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Consistent with both sources. The 'respond at the relativity level' and 'mix shifts are endogenous to pricing' bullets are the page's own judgement, not sourced; not contradicted.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Life section is arithmetic on weighted averages, recomputed (5.0% and 4.0%); that mortality and lapse vary by channel read in the SOA solutions. Reserving and ratemaking text read against Friedland (every method below the true IBNR of 2,391 when the mix changes) and Werner & Modlin.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques, Ch. 3 pp. 29-30, Ch. 7 pp. 103-105, Ch. 8 p. 139, Ch. 15 table of IBNR, Ch. 16, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (5th ed. 2016), Ch. 1 pp. 9-11, Ch. 5 premium trend, Ch. 9 pp. 153-158, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: two paragraphs split, no words changed. Opened Friedland pp.103-105 and 139: commercial auto grows 30% instead of 5%, factors rise but still fall short of the actual IBNR, and the expected claim ratio has to be raised. They agree with the page. Not reopened: Friedland pp.29-30, Ch.15 and Ch.16, Werner & Modlin, and the SOA ILA 101 solutions. Unchanged claims stand on the pass of 2026-12-24 (run 2026-12-24T03:50Z/ea40).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques, Ch. 3 pp. 29-30, Ch. 7 pp. 103-105, Ch. 8 p. 139, Ch. 15 table of IBNR, Ch. 16, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (5th ed. 2016), Ch. 1 pp. 9-11, Ch. 5 premium trend, Ch. 9 pp. 153-158, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
- note: Only split since the last pass.
