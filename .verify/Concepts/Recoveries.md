---
target: Concepts/Recoveries.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: recovery types and data conventions vs Ch. 3 p.33 and Ch. 14 p.329; deductible treatment (APD net, GL paid then recovered; case net or gross) vs Ch. 3 p.33; S&S development and ratio approaches, leverage and immature-year selection vs Ch. 14 pp.329-330; reinsurance reasonableness checks (net ≤ gross, QS ratio triangle, XOL large claims, net tail ≤ gross, net IBNR ≤ gross with fn 81 exceptions, stop-loss last) vs Ch. 14 pp.331-332; both examples recomputed (384,000; 0.0936; 1,025,500 vs 858,000; ceded 3,225,000, CDF 2.15)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 3 pp.33-34 (PDF pp.39-40); Ch. 14 pp.329-332 (PDF pp.335-338), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Every substantive claim found in Friedland Ch. 3 and Ch. 14; examples reproduce.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Types of recovery and the four ways of recording them compared with Friedland pp.33 and 329; recoverable with p.330; large negative payments with p.37; ratio approach, its formula, and its two advantages with p.330, Exhibit I Sheet 8 and the Fall 2019 Q22 report; treating an unusual immature ratio as fluctuation with the same report's sample answer 1. Recomputed 1.137, 1.125, 1.131, 0.1063, $1,275,600, $902,400, $373,200; 0.052, 0.0931, $1,350,000, $1,038,000. The link from Salvage and Subrogation to the ratio section resolves.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.33-34, 37 (PDF pp.39-40, 43); Ch.14 pp.329-332 and Exhibit I Sheets 7-9 (PDF pp.335-338, 345-347), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Fall 2019, sample answers and examiner's report, Q22, PDF pp.81-82, sha256:51609658f7f72676944585c38f8eb3bbb52fcdafc58070de5524051435100df0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f19-5.pdf
- note: Whole page re-read after its rewrite; nothing wrong found. Medium: the examples are the page's own. Friedland's own case (p.330) gives a change in recording or an unusually large claim as the possible reason for a low ratio, and the page's 'random fluctuation or a timing lag' follows the exam's sample answer.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: one paragraph split, no words changed. Opened Friedland pp.33, 329-330: the four ways of recording recoveries, the ratio approach and its two advantages, the 2008 ratio replaced by one in line with the preceding years, and the recoverable as ultimate less received. They agree with the page. Not reopened: Friedland p.37 and Exhibit I, and the Fall 2019 examiner's report. Unchanged claims stand on the earlier pass of 2027-01-02 (run 2027-01-02T03:00Z/6066).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.33-34, 37 (PDF pp.39-40, 43); Ch.14 pp.329-332 and Exhibit I Sheets 7-9 (PDF pp.335-338, 345-347), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Fall 2019, sample answers and examiner's report, Q22, PDF pp.81-82, sha256:51609658f7f72676944585c38f8eb3bbb52fcdafc58070de5524051435100df0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f19-5.pdf
- note: Only split since the earlier pass.
