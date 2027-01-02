---
target: Concepts/Student's t-Distribution.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: definition and T^2 ~ F(1,n) against Dobson; density, moments, Cauchy and normal limit against Siegrist; regression t(n-2) and t^2 = F against ISLR; table layout and every quoted value read off CAS table PDF p.16 (two-sided convention: one-sided level alpha read from the 2 alpha column); examples recomputed in python before comparing (t = 3.0 on 15 df: 1.753 < 3.0, 2.947 < 3.0 -> one-sided p < 0.005; t = 2.8 on 18 df: 2.552 < 2.8 < 2.878 -> p in (0.01, 0.02); 0.42 +/- 2.101(0.15) = (0.105, 0.735)); links resolve exactly
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.3 t-distribution eq. (1.6) T = Z/(X^2/n)^(1/2) with Z ~ N(0,1), X^2 ~ chi-squared(n) independent; §1.4.4 item 2 eq. (1.8) T^2 ~ F(1, n), printed pp.10-11 (PDF pp.27-28), sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables, 'Tail areas (two-sided) for t-distributions', columns 0.20, 0.10, 0.05, 0.02, 0.01; df 1-30, 35-60 by 5, 70, 80, 90, 100, 120, 400, Inf (df 15: 1.753, 2.947; df 18: 2.101, 2.552, 2.878), PDF p.16, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021, CAS-hosted copy), §3.1.2: 95% interval uses the 97.5% quantile of a t-distribution with n-2 df (footnote 3) and t = beta1-hat/SE has a t-distribution with n-2 df under beta1 = 0, printed pp.66-67 (PDF pp.76-77); §3.2.2 footnote 7 'The square of each t-statistic is the corresponding F-statistic' (q = 1 in (3.24)), printed p.77 (PDF p.87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), §4 Special Distributions, 'Student' page: pdf Gamma((n+1)/2)/(sqrt(n pi) Gamma(n/2)) (1 + t^2/n)^(-(n+1)/2); symmetric about 0; E(T) = 0 for n > 1; var n/(n-2) for n > 2; 1 df = Cauchy; f_n(t) -> standard normal density as n -> inf, sha256:6ff2ac51f78d5041cdf14dc24203650bbb08a608351a120f40e498876fd660c7 — https://www.randomservices.org/random/special/Student.html; Siegrist, Random, §6 Random Samples, 'Special Properties of Normal Samples' page: T = (M - mu)/(S/sqrt n) has the student t distribution with n-1 degrees of freedom, sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html
- note: All claims agree with the sources and every quoted table value matches the CAS table. Confidence medium: density, moments and the one-sample t result rest on Siegrist (rank 3).

## [F-001] Variance is infinite, not undefined, for more than 1 and up to 2 degrees of freedom
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: bullet under the variance formula
- claim: For r <= 2 the variance does not exist.
- evidence: Siegrist, Random, 'The Student t Distribution', Moments: the variance is undefined for 0 < n <= 1, infinite for 1 < n <= 2, and n/(n - 2) for n > 2. 'Does not exist' is right only in the sense that there is no finite variance. The formula and its condition r > 2 are correct.
- source_rank: 3
- proposed_action: Say that there is no finite variance for r <= 2.
- applied: false
- fingerprint: 33f1b8be6e63

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass: every formula and condition compared with a source, the paired test (new) with NIST; every critical value read off the CAS table; examples recomputed before comparing (1.5; t = 3.0; mean 7, variance 36.4, t = 2.842; t = 2.8 and interval 0.105 to 0.735); links and headings resolve
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.3 eq. (1.6) definition; §1.4.4 eq. (1.8) T^2 ~ F(1, n), printed pp.10-11 (PDF pp.27-28), sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables, 'Tail areas (two-sided) for t-distributions', rows 5, 15, 18, 100, 120 and Inf, PDF p.16, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.1.2 t-statistic with n - 2 degrees of freedom and the confidence interval, printed pp.66-67 (PDF pp.76-77); §3.2.2 F-distribution with normal errors, eq. (3.24) and footnote 7, each t-statistic squared is the F-statistic with q = 1 and n - p - 1 degrees of freedom, printed pp.76-77 (PDF pp.86-87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Random, ch. 4, The Student t Distribution, symmetry, moments, normal limit, heavier tails, sha256:6ff2ac51f78d5041cdf14dc24203650bbb08a608351a120f40e498876fd660c7 — https://www.randomservices.org/random/special/Student.html; Siegrist, Random, ch. 5, Special Properties of Normal Samples, T = (M - mu)/(S/sqrt n) has n - 1 degrees of freedom, sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html; NIST/SEMATECH e-Handbook, Analysis of paired observations, §7.3.1.1 paired differences, statistic and N - 1 degrees of freedom, sha256:020a41b3807a34f5baf30d2da27bc7a70ed66d20d015c1f8a460468692513d98 — https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm
- note: All formulas, table values and answers agree with the sources. One nit is open. Medium: the moments, the one-sample statistic and the paired test rest on Siegrist and NIST.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the variance now carries r > 2. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, special/Student, variance for n > 2, sha256:6ff2ac51f78d5041cdf14dc24203650bbb08a608351a120f40e498876fd660c7 — https://www.randomservices.org/random/special/Student.html
- note: The claims that did not change stand on the earlier passes in this log.
