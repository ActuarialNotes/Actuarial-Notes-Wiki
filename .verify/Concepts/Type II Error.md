---
target: Concepts/Type II Error.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: Definition, false-negative synonym, beta and power formulas, the three dependence bullets checked against Siegrist ch.8 §1-2, PSU STAT 415 L10 and ISLR2 §13.1. Example recomputed in python before reading the answer: c = 100 + 1.645(4) = 106.58, z = (106.58 - 110)/4 = -0.855, power = Phi(0.855) = 0.8037, beta = 0.196; agrees with the page and with PSU's power function for the same sigma/sqrt(n) = 4 and critical value 106.58; Phi(0.855) brackets 0.8023-0.8051 in the CAS table. Links resolve exact; figure builder (H0 and H1 curves, beta region left of 1.645) matches. Exam usage: Exam MAS-I (CAS).md only.
- sources_checked: Siegrist, Random, ch.8 Hypothesis Testing §1 Introduction: type 2 error = failing to reject H0 when H1 is true; 1 - Q(theta) is the type 2 error probability for theta outside Theta0; trade-off with type 1 error, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Siegrist, Random, ch.8 §2 Tests in the Normal Model: power function of the Z tests, 'increasing the sample size n or decreasing the standard deviation sigma results in a uniformly more powerful test', sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Penn State STAT 415 (2026 notes), Lesson 10 §10.3: Type II error and power definitions, power depends on the true mean, Ex 10.6 power function K(mu) = 1 - Phi((106.58 - mu)/4) for the one-sided Z test with sigma/sqrt(n) = 4 at alpha = 0.05, Ex 10.7 lower alpha -> lower power, Ex 10.8 larger n -> higher power, sha256:4277fd734c4d2b8b297124d4f9378d1fe638d9a4c4547b2689e24a9dfa1daf96 — https://online.stat.psu.edu/stat415/Lesson10.html; James, Witten, Hastie & Tibshirani, ISLR 2nd ed., Table 13.1 and §13.1.2, pp.559-560 (PDF pp.565-566): Type II errors are false negatives; power = probability of not making a Type II error given Ha holds, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Tables (version 01/15/2018), normal table p.3 (Phi(0.85) = 0.8023, Phi(0.86) = 0.8051; Pr(Z<1.645) = 0.950), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: No findings. Medium: Hogg §§4.5-4.6 (the MAS-I reading) not freely available, not read; rank-3 notes and ISLR2 ch.13 (outside the MAS-I chapters) carry the definitions.

## [F-001] Critical value rounded wrongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: last example, critical value at significance level 0.01
- claim: 100 + 2.326 × 4 = 109.31.
- evidence: 100 + 2.326 × 4 = 109.304, which rounds to 109.30. Penn State STAT 415, Lesson 10, Ex. 10.7 (sha256:c5f223c1a3c5a2e6d52b58565b72fe663268e891d5fce901d6a4b6fb7e2138bb — https://online.stat.psu.edu/stat415/Lesson10.html) has the same calculation, 100 + 2.326(16/√16) = 109.304. The page's own next step, -0.174, needs 109.304; 109.31 gives -0.1725. The answer 0.431 is right.
- source_rank: 3
- proposed_action: Write 109.304 in both places.
- applied: true
- fingerprint: c93914536b7c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-001
- status: resolved
- note: 109.31 changed to 109.304 in both lines of the example. (109.304 - 110)/4 = -0.174 and the probability 0.431 now follow from the figures shown.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: definition, beta(theta), power, and the normal-mean beta formula against the sources (Siegrist's right-tailed power function, one minus it); examples recomputed first (1 - e^-1.5 = 0.7769; Phi(-0.855) = 0.196; Phi(-0.174) = 0.431); factors section; links and figure text checked
- sources_checked: Siegrist, Random, ch.8 Hypothesis Testing §1 Introduction, type 2 error, 1 - Q(theta), trade-off with type 1 error, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Siegrist, Random, ch.8 §2 Tests in the Normal Model, power function of the Z tests, effect of n and sigma, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Penn State STAT 415, Lesson 10, §10.3, Ex. 10.6 critical value 106.58, Ex. 10.7 critical value 109.304 and effect of alpha, Ex. 10.8 effect of n, sha256:c5f223c1a3c5a2e6d52b58565b72fe663268e891d5fce901d6a4b6fb7e2138bb — https://online.stat.psu.edu/stat415/Lesson10.html; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), Table 13.1 and §13.1.2 (PDF pp.565-566), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Tables (version 01/15/2018), normal table p.3, z = 1.645 and 2.326, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: One rounding slip in the last example corrected (109.31 to 109.304). Nothing open. Medium because Hogg §§4.5-4.6, the assigned MAS-I reading, is not freely available and was not read.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now says the formula is for an upper-tailed test with known σ. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, hypothesis/Normal, power of the right-tailed test, σ known, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html
- note: The claims that did not change stand on the earlier passes in this log.
