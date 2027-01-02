---
target: Concepts/Age to Age Factor.md
created: 2026-10-31
---

## [F-001] Volume-weighted average in worked example miscomputed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- severity: major
- status: open
- locus: Example 'When the Averages Disagree', answer, second line
- claim: Volume-weighted all-year = 1.545
- evidence: The page's own definition (formula 2, and Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010) Ch.7 PDF p.93, printed 87: 'the sum of the claims ... divided by the sum of the claims for the same years at the previous age') applied to the table: Σ f·C = 1.42×4,100 + 1.45×4,300 + 1.38×900 + 1.61×4,800 + 1.63×5,200 + 1.66×5,600 = 38,799; Σ C = 24,900; 38,799/24,900 = 1.558, not 1.545. The other three averages recompute exactly (1.525, 1.633, 1.528). The 'eleven points' spread (1.525–1.633) is unchanged. sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- source_rank: 5
- proposed_action: Change 1.545 to 1.558.
- applied: true
- fingerprint: 8baadd4fb23b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Corrected to 1.558 in this run; Σf·C/ΣC = 38,799/24,900 = 1.5582.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: independent recomputation of both examples (12-24 all 1.500; 24-36 1.167/1.152/1.159; simple 1.525, vol-wtd 1.558, latest-3 1.633, medial 1.528); definitions diffed against Friedland pp.91-93; downward-development causes against p.162 (salvage/subrogation, conservative case outstanding); 'Chapter 4' reference checked (Ch.4 Meeting with Management)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.7, PDF pp.91-95 (printed 85-89): age-to-age factors, averages (simple, medial, volume-weighted, geometric), selection criteria, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.9, PDF p.162 (printed 156): development factors below 1.00, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Definitions agree with Friedland Ch.7; one arithmetic error in the second example corrected.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/cde6
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: seasonality bullet against pp.197-199: closed-to-reported at 6 months 0.71 for half-years ending December vs 0.81 ending June; 6-12 closed count factors ~1.31 (H2) vs ~1.175 (H1); selection revised from 1.292 (all latest three) to 1.183 (latest three June-ending) for 2008-1; 2008-1 projected from its own latest value 2,533 x 1.195 = 3,027 (recomputed 3,027); summation of half-year ultimates to an accident year is definitional (an accident year is its two half-years), not a claim about the text; earlier examples unchanged
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.11 Frequency-Severity Techniques, PDF pp.202-205 (printed 196-199): Auto Collision Insurer half-year example, seasonality in closed counts, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Seasonality material agrees with Friedland. The flagged sentence (accident-year ultimate = sum of its periods' ultimates) is an identity, not a sourced claim; kept.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read: definition, naming and one less row and column (p.85), averages (pp.86-87), what to look for when selecting (p.88), benchmarks and their cautions (p.88), factors below 1.000 (Ch.5 p.52, Ch.9 p.156), seasonality in closed counts (pp.197-199), Mack's variance assumptions and the averages they give (Venter pp.810-811), curves that always increase and their smoothing (Clark p.46), strengths and weaknesses of a weighted average (Exam 7 Spring 2019 Q8). Recomputed: 43,000/37,000 = 1.162; 2,475/1,650 = 1.500; 1,825/1,575 = 1.159 and simple average 1.159; simple 1.525, medial 1.528, volume-weighted 38,799/24,900 = 1.558, latest three 1.633.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 pp.84-91 (PDF pp.90-97); Ch.9 p.156 (PDF p.162); Ch.11 pp.196-199 (PDF pp.202-205): half-year collision example and seasonality, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), pp.809-811 (PDF pp.3-5), pp.830-832 (PDF pp.24-26), sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/database/proceed_proceed98_980807.pdf; Clark, LDF Curve-Fitting and Stochastic Reserving (CAS Forum, Fall 2003), p.46 (PDF p.6), sha256:1db0baa8ca6aef6711e6483601de5be6e180f016b1110a7fb0e49765c0953b9e — https://www.casact.org/sites/default/files/2021-03/7_Clark.pdf; CAS Exam 7 Spring 2019, sample answers and examiner's report, Q8 (PDF pp.58-59), sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf
- note: No findings. Medium: the examples are the page's own. Mack's 1994 paper was not opened; Venter's statement of his results was. The Exam 7 paragraph gained its own sources.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Split paragraphs on selecting a factor and on seasonality against Friedland pp.88 (PDF p.94) and 196-199 (PDF pp.202-205). Claims the tidy did not change stand on the earlier pass of 2027-01-02, run 2027-01-02T03:00Z/6066, and were not re-checked here.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 pp.84-91 (PDF pp.90-97); Ch.9 p.156 (PDF p.162); Ch.11 pp.196-199 (PDF pp.202-205): half-year collision example and seasonality, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), pp.809-811 (PDF pp.3-5), pp.830-832 (PDF pp.24-26), sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/database/proceed_proceed98_980807.pdf; Clark, LDF Curve-Fitting and Stochastic Reserving (CAS Forum, Fall 2003), p.46 (PDF p.6), sha256:1db0baa8ca6aef6711e6483601de5be6e180f016b1110a7fb0e49765c0953b9e — https://www.casact.org/sites/default/files/2021-03/7_Clark.pdf; CAS Exam 7 Spring 2019, sample answers and examiner's report, Q8 (PDF pp.58-59), sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf
- note: Paragraphs were split with no sentence changed. Not reopened: Venter, Clark and the Exam 7 Spring 2019 report, so the split in the Mack section was compared only with the earlier text.
