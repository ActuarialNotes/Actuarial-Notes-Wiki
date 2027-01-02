---
target: Concepts/Type I Error.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: Definition, false-positive synonym, alpha formula, significance-level and trade-off bullets, critical-region construction checked against Siegrist ch.8 §1, ISLR2 §13.1.2, PSU STAT 415 L9 and NIST 7.1.3.1. Example is qualitative (true H0 rejected = Type I, probability alpha = 0.05 given H0) - consistent with the conditional definition in PSU L9. Links resolve exact; figure builder (alpha tail beyond the critical value of the H0 curve) matches. Exam usage: Exam MAS-I (CAS).md only, same sense.
- sources_checked: Siegrist, Random, ch.8 Hypothesis Testing §1 Introduction: 'A type 1 error is rejecting the null hypothesis H0 when H0 is true'; significance level = maximum type 1 error probability, rejection region constructed so the level is a prescribed small value (typically 0.1, 0.05, 0.01); reducing type 1 error by shrinking R necessarily increases type 2 error, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; James, Witten, Hastie & Tibshirani, ISLR 2nd ed., §13.1.2 and Table 13.1, pp.559-560 (PDF pp.565-566): 'Type I errors are also known as false positives'; Type I error rate = probability of rejecting H0 given H0 holds; Type I/Type II trade-off, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Penn State STAT 415 (2026 notes), Lesson 9 §9.1 and §9.3: Def 9.3 alpha = probability of a Type I error = significance level, alpha a conditional probability given H0 true, typical values 0.01/0.05/0.10, as alpha decreases beta increases, sha256:4b40913ee64c6e155867542d9d3517e3384e5a942452f6fc8b1e72bf815a8acf — https://online.stat.psu.edu/stat415/Lesson09.html; NIST/SEMATECH e-Handbook §7.1.3.1 Critical values and p values: alpha = 0.05 means H0 is rejected 5% of the time when true; critical region exceeded with probability alpha under H0, sha256:1de003010ccb462a50f87f25eb777a581442a61423c97e884266d8e89b0ff797 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm
- note: No findings. Nuance not filed: for a discrete statistic the critical region can only be built with P(reject | H0) <= alpha (Siegrist §5; PSU L10 Ex 10.2 gets 0.1054 for a nominal 0.10), and for a composite H0 alpha is the maximum over H0. Medium: Hogg §4.5 (the MAS-I reading) not freely available, not read.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: definition, alpha formula, size for a composite null and normal approximation against the sources; three examples recomputed first (e^-3 = 0.0498 twice; 1 - Phi(2) = 0.0228); exp(-300/theta) increasing in theta confirmed; links and figure text checked
- sources_checked: Siegrist, Random, ch.8 Hypothesis Testing §1 Introduction, type 1 error, critical region, significance level as the maximum over a composite H0, usual levels, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §13.1.2 and Table 13.1 (PDF pp.565-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Penn State STAT 415, Lesson 9, §9.1 and §9.3, alpha as the probability of a Type I error, normal approximation, sha256:c007c80e8f2839e1a080fd92bab3f8aa70b23b965ffc8288453a8d737a64a705 — https://online.stat.psu.edu/stat415/Lesson09.html; Penn State STAT 415, Lesson 10, Ex. 10.4, Type I error of a test that rejects for a large sample mean, sha256:c5f223c1a3c5a2e6d52b58565b72fe663268e891d5fce901d6a4b6fb7e2138bb — https://online.stat.psu.edu/stat415/Lesson10.html; NIST/SEMATECH e-Handbook of Statistical Methods, §7.1.3.1 Critical values and p values, sha256:63c305121653eac4e9404907516b0fd4806f24552510cc25a36796d522b897b1 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm; CAS Exam MAS-I Tables (version 01/15/2018), normal table p.3, Phi(2.00) = 0.9772, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: No findings. Medium because Hogg §4.5, the assigned MAS-I reading, is not freely available and was not read.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Whole page. Definition against James et al. §13.1.2 and Siegrist; size as the largest probability over a composite H0 and the usual levels against Siegrist. The normal approximation, with its rejection rule X̄ > c now in the box, is Siegrist's upper-tailed test on the sample mean with the central limit theorem in place of a normal population. Recomputed: e^-3 = 0.0498, its maximum over θ ≤ 100 at 100, and 1 - Φ(2) = 0.0228.
- sources_checked: Introduction, type 1 error, maximum over H0 is the size, usual levels, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Tests in the Normal Model, upper-tailed test rejects when M > μ0 + zσ/√n, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; The Central Limit Theorem, sample mean is approximately normal with mean μ and variance σ²/n, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; James et al., An Introduction to Statistical Learning, 2nd ed., §13.1.2 and Table 13.1 (PDF pp.565-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; 7.1.3.1. Critical values and p values, §7.1.3.1, critical values and significance level, sha256:2bb4dff3ffa07c6d8fc15cd4e9b5b719024642303385d7b5baaabfd61e8f2e1c — https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm; CAS Exam MAS-I Tables, normal table p.3, Φ(2.00) = 0.9772, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: No issues found. Two Penn State pages cited before could not be opened in this run because their site's certificate failed; Siegrist's pages cover the same claims.
