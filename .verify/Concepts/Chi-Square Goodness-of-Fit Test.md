---
target: Concepts/Chi-Square Goodness-of-Fit Test.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Both worked examples recomputed in python before comparing (Q = 3.047 on 3 df; lambda-hat = 0.6, probabilities 0.5488/0.3293/0.0988/0.0231, expected 274.41/164.64/49.39/11.56, Q = 6.658 on 2 df, p = 0.036) and every displayed number matches; critical values read off the MAS-I chi-square table; df rule k - 1 - r checked against Siegrist, NIST and SOA #222; E_j >= 5 rule, binning dependence, discrete applicability and test of independence checked; links resolve; LaTeX balanced, KaTeX macros only. The syllabus readings themselves (Hogg §4.7, Tse §13.2.3) are not freely available, hence medium.
- sources_checked: Siegrist, Random, ch.8 §6 Chi-Square Tests: statistic sum (O_j - e_j)^2/e_j, reject iff V > chi^2_(k-1)(1 - alpha), k - 1 df because the counts sum to n, rule of thumb e_j >= 5 and as many cells as possible subject to it, one df lost per estimated parameter, test of independence with E_ij = N_i M_j / n on (k-1)(m-1) df, sha256:379cf5939801c94b251884c0c82f0e6efc7ecce35cec11a645881d7ca9c7a6aa — https://www.randomservices.org/random/hypothesis/ChiSquare.html; NIST/SEMATECH e-Handbook §1.3.5.15 Chi-Square Goodness-of-Fit Test: E_i = N(F(Y_u) - F(Y_l)); k - c df with c = estimated parameters + 1; value depends on the binning; applies to discrete distributions such as the binomial and Poisson while K-S and A-D are restricted to continuous ones, sha256:e0110e7f23ed6b65947c69d9970817744285553a943548b52d7a527794c88b13 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm; SOA Exam C Sample Solutions (C-09-15), Question #222, PDF p.80: Poisson lambda estimated from the data, four cells, d.f. = 4 - 1 - 1 = 2, critical values 5.99 (5%), 7.38 (2.5%), sha256:de58b71716cce5fbbe82cd3b31d1533db67686a86cabe407844ae403534a9a4a — https://www.soa.org/globalassets/assets/files/edu/edu-exam-c-sample-sol.pdf; CAS Exam MAS-I Tables (version 01/15/2018), p.20 chi-square 'Lower-tail areas': df 2 0.950 -> 5.99, 0.975 -> 7.38; df 3 0.950 -> 7.81, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), reading list PDF p.6: Hogg Domain B §4.7; Tse §13.2, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, printed contents PDF pp.10-13: §13.2.3 'Chi-square goodness-of-fit test' (contents only; body not freely available), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf

## [F-001] The test for a shifting claim frequency does not say the counts must be Poisson
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: section 'Test for shifting risk parameters', formula and the degrees-of-freedom paragraph
- claim: The statistic, the sum of (A_i - w_i lambda)^2 / (w_i lambda), has m degrees of freedom with a given frequency because the periods' counts are independent, and m - 1 when the frequency is estimated.
- evidence: Independence is not enough. Each term is divided by the expected count, which is the variance of the count only when the counts are Poisson. Rodriguez, Ch.4 §4.2.2 p.8, gives this statistic for Poisson responses, says its denominator is the variance of the observed value, and gives n - p degrees of freedom. For overdispersed counts the test rejects too often: in a simulation of four periods with mean 50 and a constant frequency, the 5% test rejected 4.9% of the time for Poisson counts and 27% for negative binomial counts with variance twice the mean. Neither the section nor its example mentions the Poisson assumption. The example's arithmetic is right.
- source_rank: 3
- proposed_action: State that the claim counts are assumed to be independent Poisson counts, in the section and in its example.
- applied: false
- fingerprint: 66e3d82f2fcc

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: statistic, degrees of freedom, rule of 5 and independence test against Siegrist, NIST and SOA; all four examples recomputed first: 5.0 on 5 df; 6.658 on 2 df with expected counts 274.41, 164.64, 49.39, 11.56; 9.259 on 1 df; 7.519 on 3 df; critical values against the CAS table; shifting-parameters test against Mahler (12 segments, 11 df) and Rodriguez; wiki-links resolve; math delimiters balanced
- sources_checked: Siegrist, Random (randomservices.org), Ch.8 §6 'Chi-Square Tests', statistic, k - 1 degrees of freedom, expected counts of at least 5, multi-sample tests with m and m - 1 and (k - 1)(m - 1) degrees of freedom, sha256:379cf5939801c94b251884c0c82f0e6efc7ecce35cec11a645881d7ca9c7a6aa — https://www.randomservices.org/random/hypothesis/ChiSquare.html; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.5.15 'Chi-Square Goodness-of-Fit Test', k - c degrees of freedom, c = estimated parameters + 1 (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:6a346735908e47ac33db370555fca9e66f023f81fceaeabf8b7a43d088bf6ead — https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm; SOA Exam C Sample Solutions (C-09-15), Question #222 p.80 (Poisson, 4 - 1 - 1 = 2 degrees of freedom), Question #140 p.51 (combining cells below 5), Question #71 p.26 (no estimated parameters), sha256:de58b71716cce5fbbe82cd3b31d1533db67686a86cabe407844ae403534a9a4a — https://www.soa.org/globalassets/assets/files/edu/edu-exam-c-sample-sol.pdf; CAS Exam MAS-I Tables (version 01/15/2018), p.20, chi-square table, 0.950 column: 3.84, 5.99, 7.81 and 11.07 for 1, 2, 3 and 5 degrees of freedom, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Mahler, 'An Example of Credibility and Shifting Risk Parameters', PCAS LXXVII (1990), §4.2 and Table 4, PDF pp.11-12: chi-squared test of 12 five-year segments against their overall mean, 11 degrees of freedom, sha256:101593b055845cf0882738352dde247da6c40bb5f029f394b5c1ebc597dfdb58 — https://www.casact.org/sites/default/files/database/proceed_proceed90_90225.pdf; Rodriguez, Generalized Linear Models (Princeton lecture notes), Ch.4, §4.2.2 p.8: Pearson's statistic for Poisson responses, n - p degrees of freedom, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list, PDF p.6: Hogg §4.7 and Tse §13.2, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: All formulas, examples and critical values agree with the sources. One major issue open: the shifting-frequency test leaves out that the counts must be Poisson. Medium because Hogg §4.7 and Tse §13.2 are not freely available.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-001
- status: resolved
- note: The section and its example now say that the claim counts are assumed to be independent Poisson counts, and why: the expected count in each denominator is then also the variance. Rodriguez, Ch.4 §4.2.2 p.8: for Poisson data 'the denominator is the variance of the observed value', and the statistic is approximately chi-squared with n - p degrees of freedom in large samples, which gives m with a given frequency and m - 1 with one estimated. Simulating the example's four years with independent Poisson counts, the 5% test rejected a constant frequency 5.0% of the time with 4 degrees of freedom and a given frequency, and 4.9% with 3 and an estimated one.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Delta pass on the edited text; the unchanged text was checked earlier in this run and is the same text. New sentences compared with Rodriguez Ch.4 §4.2.2 and Siegrist Ch.8 §6 (m degrees of freedom when fully specified, m - 1 when one common value is estimated). Example recomputed: expected counts 47.62, 57.14, 52.38, 42.86; terms 0.403, 2.893, 0.366, 3.857; 7.52 on 3 df. Sizes of both tests simulated.
- sources_checked: Siegrist, Random (randomservices.org), Ch.8 §6 'Chi-Square Tests', statistic, k - 1 degrees of freedom, expected counts of at least 5, multi-sample tests with m and m - 1 and (k - 1)(m - 1) degrees of freedom, sha256:379cf5939801c94b251884c0c82f0e6efc7ecce35cec11a645881d7ca9c7a6aa — https://www.randomservices.org/random/hypothesis/ChiSquare.html; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.5.15 'Chi-Square Goodness-of-Fit Test', k - c degrees of freedom, c = estimated parameters + 1 (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:6a346735908e47ac33db370555fca9e66f023f81fceaeabf8b7a43d088bf6ead — https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm; SOA Exam C Sample Solutions (C-09-15), Question #222 p.80 (Poisson, 4 - 1 - 1 = 2 degrees of freedom), Question #140 p.51 (combining cells below 5), Question #71 p.26 (no estimated parameters), sha256:de58b71716cce5fbbe82cd3b31d1533db67686a86cabe407844ae403534a9a4a — https://www.soa.org/globalassets/assets/files/edu/edu-exam-c-sample-sol.pdf; CAS Exam MAS-I Tables (version 01/15/2018), p.20, chi-square table, 0.950 column: 3.84, 5.99, 7.81 and 11.07 for 1, 2, 3 and 5 degrees of freedom, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Mahler, 'An Example of Credibility and Shifting Risk Parameters', PCAS LXXVII (1990), §4.2 and Table 4, PDF pp.11-12: chi-squared test of 12 five-year segments against their overall mean, 11 degrees of freedom, sha256:101593b055845cf0882738352dde247da6c40bb5f029f394b5c1ebc597dfdb58 — https://www.casact.org/sites/default/files/database/proceed_proceed90_90225.pdf; Rodriguez, Generalized Linear Models (Princeton lecture notes), Ch.4, §4.2.2 p.8: Pearson's statistic for Poisson responses, denominator is the variance of the observed value, approximately chi-squared with n - p degrees of freedom in large samples, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list, PDF p.6: Hogg §4.7 and Tse §13.2, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: No issues open. 'Has m degrees of freedom' without 'approximately' is not recorded as an issue: the phrase gives the number of degrees of freedom, and the opening section already says that the statistic is approximately chi-squared and that every expected count must be at least 5. Medium because Hogg §4.7 and Tse §13.2 are not freely available.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the boxes now name degrees of freedom and the expected count. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, hypothesis/ChiSquare, degrees of freedom with estimated parameters; test of independence, sha256:379cf5939801c94b251884c0c82f0e6efc7ecce35cec11a645881d7ca9c7a6aa — https://www.randomservices.org/random/hypothesis/ChiSquare.html
- note: The claims that did not change stand on the earlier passes in this log.
