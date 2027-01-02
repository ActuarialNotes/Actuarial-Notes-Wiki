---
target: Concepts/p-Value.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: Definition, both formula blocks and all six bullets checked against ISLR2 §§3.1.2, 3.2.2, 13.1, Siegrist ch.8 §1-2, CMU 36-705 Lec 22 and PSU STAT 415 L9-L10. Examples recomputed in python before reading the answers: P(Z > 2.50) = 0.00621 (CAS table 1 - 0.9938 = 0.0062), two-sided 0.0124 (> 0.01, < 0.05); Wald z = 0.184/0.101 = 1.822, two-sided p = 2(0.0344) = 0.0688 = 0.069 (CAS table Phi(1.82) = 0.9656), e^0.184 = 1.202. All agree. Links ([[Sampling Distribution]], [[Power of a Test]], [[Variable Selection]], [[Parameter Estimate Tables]], [[Generalized Linear Model]], [[AIC]], [[Deviance]]) resolve exact; figure builder (alpha region beyond 1.645, p tail beyond 2.50) matches. Exam usage: Exam MAS-I (CAS).md only.
- sources_checked: James, Witten, Hastie & Tibshirani, ISLR 2nd ed. (Springer 2021, CAS-hosted copy): §3.1.2 p.67 (PDF p.77) p-value of the coefficient t-statistic; §3.2.2 p.77 (PDF p.87) each coefficient's p-value is 'the partial effect of adding that variable to the model' and with p = 100 null predictors about 5% of p-values fall below 0.05 by chance; §13.1.1 pp.556-558 (PDF pp.562-564) p-value definition, it is NOT the probability that H0 holds, it maps the statistic onto a number between 0 and 1, one- vs two-sided p-values (footnote 8), failing to reject may only reflect a small sample; §13.1.2 p.560 reject when p is below alpha, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Random, ch.8 §1 Introduction (P-value = smallest alpha for which H0 is rejected) and §2 Tests in the Normal Model (P-values 2[1 - Phi(|Z|)], 1 - Phi(Z), Phi(Z)), sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html ; sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Balakrishnan, CMU 36-705 Intermediate Statistics (Fall 2019), Lecture 22 §22.1-22.2: p-value is the smallest alpha at which H0 is rejected, 'p is NOT equal to P(H0 | X)', and under the null P0(p-value <= u) = u for a continuous statistic (uniform on [0,1]), sha256:0770209dedee94e5af6d737ea4c6beb4f85386be3fa29e3d7d0c8335e56c56e5 — https://www.stat.cmu.edu/~siva/teaching/705/lec22.pdf; Penn State STAT 415 (2026 notes), Lesson 9 §9.4 (Def 9.5 P-value; two-tailed P-value = 2 x one-tailed) and Lesson 10 §10.4 (Wald statistic (theta-hat - c)/se, p = 2 Phi(-|Z*|)), sha256:4b40913ee64c6e155867542d9d3517e3384e5a942452f6fc8b1e72bf815a8acf — https://online.stat.psu.edu/stat415/Lesson09.html ; sha256:4277fd734c4d2b8b297124d4f9378d1fe638d9a4c4547b2689e24a9dfa1daf96 — https://online.stat.psu.edu/stat415/Lesson10.html; CAS Exam MAS-I Tables (version 01/15/2018), normal table p.3 (Phi(2.50) = 0.9938, Phi(1.82) = 0.9656), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: No findings. Conventions noted, not corrected: reject when p < alpha (ISLR, CMU) vs p <= alpha (Siegrist, PSU); the uniform-under-H0 statement also needs a simple null (CMU: 'under some assumptions'). Medium: Hogg §4.6 (the MAS-I reading for p-values) not freely available, not read.

## [F-001] The t distribution is missing for linear regression
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: 'p-value of a regression coefficient', test statistic formula
- claim: In the output of a linear regression or a generalized linear model, the test statistic for a coefficient is z, the estimate over its standard error.
- evidence: James et al. §3.1.2 eq. 3.14 (PDF p.77, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf) call this ratio a t-statistic in linear regression, and its p-value comes from a t distribution with n - 2 degrees of freedom in simple regression. The page calls it z for both models and never names the distribution, so a reader could use the normal table for a small regression. The ratio itself is right, and the Poisson GLM example correctly uses the normal distribution.
- source_rank: 2
- proposed_action: Say that in a linear regression the ratio is a t statistic, with n - p - 1 degrees of freedom for p predictors, and that the normal distribution applies to a GLM in large samples.
- applied: false
- fingerprint: 82faf4ff483e

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: definition, smallest-alpha property, one- and two-sided formulas, coefficient test and the trap against the sources; examples recomputed first (0.0062; t = 2.30 on 12 df gives 0.040, inside 0.02 to 0.05; z = 1.82, p = 0.069); table values read in the CAS exam tables; links and figure text checked
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §3.1.2 eq. 3.14 (PDF p.77), §3.2.2 (PDF p.87), §13.1.1-13.1.2 definition, two-sided p-value, not the probability that H0 holds (PDF pp.562-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Random, ch.8 Hypothesis Testing §1 Introduction, P-value as the smallest significance level at which H0 is rejected; reject when P <= alpha, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Siegrist, Random, ch.8 §2 Tests in the Normal Model, Z tests, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Balakrishnan, CMU 36-705 Intermediate Statistics (Fall 2019), Lecture 22 §22.1, p-value is the smallest alpha at which H0 is rejected, sha256:0770209dedee94e5af6d737ea4c6beb4f85386be3fa29e3d7d0c8335e56c56e5 — https://www.stat.cmu.edu/~siva/teaching/705/lec22.pdf; Penn State STAT 415, Lesson 9, §9.4 p-value approach, sha256:c007c80e8f2839e1a080fd92bab3f8aa70b23b965ffc8288453a8d737a64a705 — https://online.stat.psu.edu/stat415/Lesson09.html; Penn State STAT 415, Lesson 10, §10.4 Wald test, sha256:c5f223c1a3c5a2e6d52b58565b72fe663268e891d5fce901d6a4b6fb7e2138bb — https://online.stat.psu.edu/stat415/Lesson10.html; NIST/SEMATECH e-Handbook of Statistical Methods, §7.1.3.1 Critical values and p values, sha256:63c305121653eac4e9404907516b0fd4806f24552510cc25a36796d522b897b1 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.3.2-2.4.1 p-value of a coefficient, linear effect of a continuous variable (PDF pp.19-20), §5.3-5.4 (PDF pp.57-58), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Tables (version 01/15/2018), normal table p.3, Phi(2.50) = 0.9938, Phi(1.82) = 0.9656; t table p.16, 12 df: 2.179 and 2.681, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: Definitions and all examples agree with the sources. One minor issue is open: the t distribution is not mentioned for a linear regression coefficient. Medium because Hogg §4.6, the assigned MAS-I reading, is not freely available and was not read. Sources differ on whether p = alpha rejects; the page follows Siegrist.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The page now says that in a linear regression with p predictors the ratio is a t statistic with n - p - 1 degrees of freedom, and that the standard normal applies to a Poisson or logistic regression in large samples. James et al., Eq. 3.14 (PDF p.77), gives n - 2 for one predictor; Tables 4.1 and 4.11 (PDF pp.146, 178) use z for logistic and Poisson regression.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page. Definition and the two-sided rule against James et al. §13.1.1, NIST and Siegrist; smallest significance level against Siegrist and Balakrishnan; the symmetry condition now in the box against Siegrist, who doubles the tail for Z, symmetric about 0; coefficient statistic against James et al. Eq. 3.14 and Tables 4.1 and 4.11; what a coefficient's p-value does and doesn't show against Goldburd et al. Recomputed: 0.0062; t table for 12 df read from the page image, 2.179 and 2.681; 0.184/0.101 = 1.82 and 0.069.
- sources_checked: James et al., An Introduction to Statistical Learning, 2nd ed., §3.1.2 Eq. 3.14 (PDF p.77), §4.3.2 Table 4.1 z-statistic (PDF p.146), Table 4.11 Poisson regression (PDF p.178), §13.1 (PDF pp.563-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Introduction, P-value as the smallest significance level that rejects H0, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Tests in the Normal Model, P-value 2[1 - Φ(|Z|)] for the two-sided test; Z and t are symmetric about 0, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Balakrishnan, §22.1 p-values, sha256:0770209dedee94e5af6d737ea4c6beb4f85386be3fa29e3d7d0c8335e56c56e5 — https://www.stat.cmu.edu/~siva/teaching/705/lec22.pdf; 7.1.3.1. Critical values and p values, §7.1.3.1, critical values and p values, sha256:2bb4dff3ffa07c6d8fc15cd4e9b5b719024642303385d7b5baaabfd61e8f2e1c — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm; Goldburd et al., GLMs for Insurance Rating, CAS Monograph 5, 2nd ed., §2.3.2-2.4.1 (PDF pp.19-20), §5.3 (PDF p.57), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Tables, normal table p.3, t table p.16, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: F-001 is corrected: the page now says the ratio is a t statistic with n - p - 1 degrees of freedom in linear regression. Two Penn State pages cited before could not be opened in this run because their site's certificate failed, so they are not cited; the sources listed cover the same claims.
