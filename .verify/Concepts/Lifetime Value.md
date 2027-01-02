---
target: Concepts/Lifetime Value.md
created: 2026-09-12
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: The LTV formula diffed against Werner's own construction — his column notes read (5) profit = premium - losses - expense, (7) cumulative persistency = (6) x prior (7), (8) = (5) x (7), (9) = (8) discounted by 5% per annum — i.e. the page's sum of profit x survival probability, discounted, exactly; the retention ratio definition diffed against Werner p.10 ('Number of Policies Renewed / Number of Potential Renewal Policies', his 85,000/100,000 = 85% example); both examples recomputed from scratch before reading the answers (a-angle-4 at 8% = 3.31213, PV $397.46, LTV +$147.45; at p = 0.80 the geometric factors 0.7407/0.5487/0.4064/0.3011 sum to 1.99695, PV $239.63, LTV -$10.37; at p = 0.65 they sum to 1.31329, PV $157.60, LTV -$92.40) and the average-customer-life claims (1/0.15 = 6.7, 1/0.10 = 10).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 13 p.257 and Tables 13.16-13.17 with their column notes (PDF pp.269-270), and Ch. 1 p.10 (PDF p.22), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: Clean pass — every figure reproduced to the cent and the structure matches Werner's lifetime value tables.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: New table bullet diffed against W&M's column notes ((5) = (2) - (3) - (4); (7) = (6) x prior (7); (8) = (5) x (7); (10) = (2) x (7) discounted at 5%; (11) = (9)/(10)). 'Discounted from its start' recomputed: 800 x 0.75/1.05 = 571.43, 790 x 0.563/1.05^2 = 403.42, year 1 = 810.00 undiscounted; 83.01/2,088.06 = 4.0%. Rest of page unchanged since 2026-09-12.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 13 pp. 257-258 (PDF pp. 269-270), Tables 13.16-13.17, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Clean pass. The page's LTV formula discounts year t by (1+r)^t, while Werner's table discounts from the start of each year; the new bullet states Werner's convention, so the two are reconciled on the page.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Formula, cumulative persistency, start-of-year discounting and profit as a percentage of premium compared with the column notes of Tables 13.16-13.17; the one-year and four-year rankings with p.257; the retention model and tenure with p.259; the retention ratio with Ch.1 p.10; choosing a rate change by profit with Fall 2019 Q8; asset share pricing, higher first-year expenses and losses, and riskier insureds leaving sooner with Feldblum pp.191-201 and 206-210, and higher losses on new policies with Fall 2016 Q13c; franchise value with Panning pp.5-7, and retention that varies by year with Exam 9 Spring 2017 Q12a. Recomputed: -25, 35, 75, 115; persistency-adjusted present values sum to $82.97 over $2,087.70 = 4.0%; 1,433.33/1.7619 = $813.51; $212,500, $240,000, $252,000.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.13 pp.255-260 (PDF pp.267-271), Tables 13.16-13.17; Ch.1 p.10 (PDF p.22), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Feldblum, Personal Automobile Premiums: An Asset Share Pricing Approach for Property/Casualty Insurance (PCAS LXXXIII, 1996), pp.191-195, 199-201, 206-210, 228 (PDF pp.2-6, 10-12, 17-21, 39), sha256:9defd8f629310dbde14cac22d5f1a32e31a2db9cd4f2b70a80492344c688bad2 — https://www.casact.org/sites/default/files/database/proceed_proceed96_96190.pdf; CAS Exam 5 Fall 2019 — sample answers and examiner's report, Q8, PDF pp.52-53, sha256:51609658f7f72676944585c38f8eb3bbb52fcdafc58070de5524051435100df0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f19-5.pdf; CAS Exam 5 Fall 2016 — sample answers and examiner's report, Q13c, PDF p.58, sha256:ca09c50a744a462ecef90f59e436daec7da51ede0493cd5ebadc65f761e826f7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f16-5.pdf; Panning, Managing Interest Rate Risk: ALM, Franchise Value, and Strategy (Willis Re, July 2006), pp.5-7, sha256:9f569b0edf7a677b08716b2c06103c0c7826007d00c5a17c5f4d32f129e32278 — https://www.casact.org/sites/default/files/2021-03/9_Panning.pdf; CAS Exam 9 Spring 2017 — sample answers and examiner's report, Q12 part a, PDF pp.61-62, sha256:bca96aba31c0e64a7b054e54622485f16ed3195dcce4b2c7bf94505134ab7176 — https://www.casact.org/sites/default/files/2021-03/17-9.pdf
- note: Whole page re-read after its rewrite; nothing wrong found. The sections on new business and franchise value had no source on the record and now have one. The page's $82.97 and Werner & Modlin's $83.01 differ only because the book rounds 56.25% to 56.3%. Medium, down from high: two examples are the page's own.
