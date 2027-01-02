---
target: Concepts/Actual vs Expected Analysis.md
created: 2026-10-31
---

## [F-001] Expected-emergence formula is Friedland's only when the prior ultimate came from the development technique
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/0351
- date: 2026-10-31
- severity: major
- status: open
- locus: defining formula (Expected emergence)
- claim: Expected emergence = U_prior × (1/CDF_{n+1} − 1/CDF_n)
- evidence: Friedland Ch.15 'Monitoring and Interim Techniques', printed p.351 (PDF p.357): 'expected reported claims in the calendar year are equal to: [(ultimate claims selected at December 31, 2007 – actual reported claims at December 31, 2007) / (% unreported at December 31, 2007)] x (% reported at December 31, 2008 - % reported at December 31, 2007)', with % unreported = 1 − 1/CDF. Worked: AY07 = [($2,798 − $2,463)/(1 − 0.880)] × (0.999 − 0.880) = $332; the page's formula gives 2,798 × 0.119 = $333. The two agree only when actual reported at the prior valuation equals U_prior/CDF_n, i.e. when the prior ultimate was itself selected by the reported development technique — Friedland notes deriving the pattern from CDFs is reasonable in that case but 'actuaries often rely on techniques other than the development technique to select ultimate claims'. For a BF- or Cape Cod-selected ultimate the page's formula scores emergence against the wrong base. The page's own Example 1 (reported 6.0M = 60% of 10.0M) gives 1.5M under both forms, so no example changes.
- source_rank: 2
- proposed_action: Replace the formula with Friedland's: (U_prior − Reported_n)/(1 − 1/CDF_n) × (1/CDF_{n+1} − 1/CDF_n).
- applied: true
- fingerprint: aea3541ba082

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/0351
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Formula transcribed from Friedland Ch.15 printed p.351 (PDF p.357): Expected emergence = (U_prior − Reported_n)/(1 − 1/CDF_n) × (1/CDF_{n+1} − 1/CDF_n). Example 1 still reproduces 1,500,000 ((10.0M − 6.0M)/0.40 × 0.15).

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/0351
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Examples recomputed before reading the stated answers: Ex.1 expected 10.0M × (0.75 − 0.60) = 1.5M (Friedland form (10.0M − 6.0M)/0.40 × 0.15 = 1.5M), actual 8.1M − 6.0M = 2.1M, A/E 1.40, re-estimate 8.1M/0.75 = 10.8M, +8% — all match. Ex.2 reasoning (uniform reported A/E ≈ 1.3 with paid ≈ 1.0 → case strengthening; reported development factors then overstate) is consistent with Friedland Ch.15 p.349-350 on case outstanding strength. Formula diffed against Friedland's DC Insurer model (F-001, fixed). Definition and 'primary monitoring tool between full reviews' against Ch.15 pp.350-351: Wiser's fourth phase, 'deviations of actual development from projected development ... one of the most useful diagnostic tools', models capturing actual vs expected reported or paid by month or quarter, by accident year between successive valuations. Task B17 wording ('actual versus expected') from the Fall 2026 outline p.5. Wiki links and figure embed resolve.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 3rd ver. July 2010), Ch.15 pp.345-353 (PDF pp.351-359), Ch.7 p.93 (PDF p.99), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Content Outline, Fall 2026, pp.3-6 (tasks A3, B16-B20; Complete Text References), sha256:fd8373ae9bbe7e56b93f99cee304c76c1d29a9d0dc7f07e6ed500bd647f41795 — https://www.casact.org/sites/default/files/2026-03/Exam_5_CO_2026_Fall.pdf
- note: Verified against Friedland Ch.15. F-001 (major) fixed by transcribing Friedland's expected-claims formula. The paid-vs-reported diagnostic bullet and the 'run of deviations is a signal' heuristic are the page's own reasoning — not stated in Friedland, but consistent with Hugh White's problem as Friedland quotes it (p.352-353: no answer is satisfactory 'without further extensive investigation').

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/cde6
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: whole page against Ch.15; purpose of A/E (p.351); interpolation: quarterly interpolation sufficient for monthly, annual usually not appropriate esp. most immature years (p.352); BF 40/70/85/100 vs uniform 25/50/75/100 (p.352); White's options 1-3 and 'none ... satisfactory without further extensive investigation' (p.353); writer's interpolation example recomputed: 60% + (3/12)(20%) = 65%; Example 1 recomputed with Friedland's formula ((10.0M-6.0M)/0.40 x 0.15 = 1.5M; A/E 1.40; 10.8M)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.15 Evaluation of Techniques, PDF pp.357-359 (printed 351-353): A/E purpose and expected-claims formula, quarterly/monthly interpolation, Bornhuetter-Ferguson quarterly distribution, Hugh White's three options, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: New material agrees with Friedland Ch.15; the 60%/80% interpolation example is illustrative and arithmetically correct.

## [C-003] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- note: The new group insurance section was checked and is right. 118%, 1.9 and 6.0 agree. Read against: CIA, predictive analytic models for group disability terminations, May 2019 (219060e); CIA, group life waiver of premium study, 2020 (220015e). The page was already stale before that section was added, so the rest still needs its own check.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read: expected emergence formula, the 2008 example and the alternative pattern (p.351), interpolation and the Bornhuetter-Ferguson quarterly pattern (p.352), White's three answers (p.353), stronger case reserves (pp.101-102), the A/E convention for group claims (CIA 219060 p.6, 220015 pp.20-25). Recomputed: 335 x 0.992 = 332; 10.0M, 60%, 75%, 1.5M by both forms; 2.1M and 1.40; 83.64%, 218, 4,218 and 182; A/E 118%, 1.9 and 6.0. Recomputed Exhibit IV Sheet 4: 88.0% and 98.4% interpolated give 91.5% and 95.0%, the exhibit's figures.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 p.93 (PDF p.99); Ch.15 pp.350-353 (PDF pp.356-359), Exhibit IV Sheets 1, 3 and 4 (PDF pp.368, 370-371); Ch.7 pp.101-102 (PDF pp.107-108), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CIA, Predictive Analytic Models for group LTD terminations, May 2019 (219060e), p.6, sha256:f8463b029a5b910b200f196746fd57a1834303d015966c2e0750b5c3d075089d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35541&fid=15489; CIA, Group Life Waiver Study, January 2020 (220015e), pp.20-25, sha256:781098283391cc8ab20707f8145a9a04ae5aa9da8bf6ecfda23396446908dcf7 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35655&fid=15713; CAS Exam 5 Content Outline v.1, December 1, 2026 (April/May 2027 administration), task B.3.8, sha256:870a25f62582a69a104daedc6d67c28710ee8e31e4d2f79f22c6186ad192d9eb — https://www.casact.org/sites/default/files/2026-03/Exam_5_CO_2026_Fall.pdf
- note: No findings. Friedland's p.352 and the exhibit note speak of interpolating the development factors, but the exhibit's percentages come from interpolating the percentage reported, as this page teaches; interpolating the CDFs would give 91.2% and 94.7%. Medium: the table of causes, the group section's square root test and most examples are the page's own.

## [F-002] The standard deviation is given to the expected number, and A is not defined
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- severity: minor
- status: open
- locus: Group life and disability claims, sentence before the test value formula
- claim: If claims are independent, the number expected, E, has a standard deviation of about the square root of E.
- evidence: The actual number varies, not the expected one. Werner & Modlin Ch.12 p.218 (PDF p.230): with Poisson claim occurrence, 'the expected number of claims, E(Y), equals the variance, Var(Y)', where Y is the number of claims. The formula used A without saying what it is; CIA 219060e p.6 defines A/E as the number of actual claim terminations against the number expected.
- source_rank: 2
- proposed_action: Give the standard deviation to the actual number, and define A and E below the formula.
- applied: true
- fingerprint: 2a445d5a8209

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now gives the standard deviation to the actual number, and a bullet defines A and E.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: 'for independent claims' added to the test value box and 'by linear interpolation' to the interpolation box. Opened Friedland pp.350-353 (expected emergence, interpolation, White's three answers), CIA 219060e p.6 (A/E compares the number of actual with the number of expected terminations), CIA 220015e pp.20-25 and Werner & Modlin pp.217-218 (for a Poisson count the variance equals the expected number). Recomputed 118%, 1.9, 6.0 and 83.64%. Not reopened: Friedland pp.93, 101-102 and Exhibit IV, and the Exam 5 content outline. Unchanged claims stand on the earlier pass of 2027-01-02 (run 2027-01-02T03:00Z/6066).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 p.93 (PDF p.99); Ch.15 pp.350-353 (PDF pp.356-359), Exhibit IV Sheets 1, 3 and 4 (PDF pp.368, 370-371); Ch.7 pp.101-102 (PDF pp.107-108), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CIA, Predictive Analytic Models for group LTD terminations, May 2019 (219060e), p.6, sha256:f8463b029a5b910b200f196746fd57a1834303d015966c2e0750b5c3d075089d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35541&fid=15489; CIA, Group Life Waiver Study, January 2020 (220015e), pp.20-25, sha256:781098283391cc8ab20707f8145a9a04ae5aa9da8bf6ecfda23396446908dcf7 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35655&fid=15713; CAS Exam 5 Content Outline v.1, December 1, 2026 (April/May 2027 administration), task B.3.8, sha256:870a25f62582a69a104daedc6d67c28710ee8e31e4d2f79f22c6186ad192d9eb — https://www.casact.org/sites/default/files/2026-03/Exam_5_CO_2026_Fall.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12 pp.217-218 (PDF pp.229-230), Poisson claim counts, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One minor finding opened and fixed; A and E are now defined.
