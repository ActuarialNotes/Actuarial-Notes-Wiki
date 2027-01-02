---
target: Concepts/Power of a Test.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: Definition, the two formula blocks, the four drivers of power, the alpha/power trade-off and 'only more data improves both', the power-function shape, the Neyman-Pearson statement, 'fail to reject is not accept' (PSU L9 §9.1.2) and sample-size use checked against Siegrist ch.8 §1/§2/§5 and PSU STAT 415 L9-L10. Examples recomputed in python before reading the answers: critical xbar = 5,000 + 1.645(80) = 5,131.6, power at 5,200 = Phi(0.855) = 0.8037 (beta 0.196); n = ((1.645 + 1.282)(800)/200)^2 = 137.08 -> 138; exact 80%-power n = 98.9, so 'about 38 extra claims' from n = 100 holds. All agree. Links resolve exact; figure builder (power curves n = 25 and 100 from alpha, point 0.80 at 5,200) matches. Exam usage: Exam MAS-I (CAS).md only.
- sources_checked: Siegrist, Random, ch.8 Hypothesis Testing §1 Introduction: power = probability of rejecting H0 for a distribution in H1; power function Q(theta) = P_theta(X in R), Q is the type 1 error probability on Theta0, 1 - Q the type 2 probability off it; uniformly most powerful tests, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Siegrist, Random, ch.8 §2 Tests in the Normal Model: power functions with Q(mu0) = alpha and Q -> 1 away from the null, larger n or smaller sigma gives a uniformly more powerful test, one-sided sample-size formula n = (sigma[z(power) - z(alpha)]/(mu1 - mu0))^2, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Siegrist, Random, ch.8 §5 Likelihood Ratio Tests: Neyman-Pearson lemma - the likelihood-ratio rejection region is most powerful among regions of no greater size for simple H0 vs simple H1, sha256:60b047835a3f644cd2317c8ab984b8d41ae7669f53c1d32a79705942670b9b04 — https://www.randomservices.org/random/hypothesis/Likelihood.html; Penn State STAT 415 (2026 notes), Lesson 10 §10.3: Def 10.1 power; power function K(mu) with alpha = K(mu0); lower alpha lowers power; 'the only way that alpha and beta can be decreased simultaneously is by increasing the sample size n'; §10.3.3 sample size for 0.90 power using 1.645 + 1.28, sha256:4277fd734c4d2b8b297124d4f9378d1fe638d9a4c4547b2689e24a9dfa1daf96 — https://online.stat.psu.edu/stat415/Lesson10.html; CAS Exam MAS-I Tables (version 01/15/2018), normal table p.3 (Phi(0.85) = 0.8023, Phi(0.86) = 0.8051; z = 1.282 for 0.900 and 1.645 for 0.950), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: No findings. Notation noted, not corrected: the page uses beta for the Type II probability and z_beta as an upper point; Siegrist's sample-size formula writes beta for the power and uses quantiles of order p - same n. Medium: Hogg §§4.5-4.6, 8.1-8.2 (the MAS-I reading) not freely available, not read.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: definition, power at the null value equals the significance level; power formula for the upper-tailed test of a mean and its four drivers; sample-size formula and rounding up. Examples recomputed first: 0.0107 and 0.3758; critical value 5,131.6 and power 0.8037; √n ≥ 11.708, n ≥ 137.08, so 138. Links checked; the figure's 0.804 matches the example.
- sources_checked: Siegrist, Random, ch.8 §1 Introduction to hypothesis testing: rejection region, significance level as the size of the region, power = probability of rejecting H0 under a distribution in H1, type 2 error, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Siegrist, Random, ch.8 §2 Tests in the Normal Model: power functions, Q(μ0) = α, larger n or smaller σ gives a more powerful test, one-sided sample size n = (σ[z(β) − z(α)]/(μ1 − μ0))²; variance test statistic (n−1)S²/σ0², sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Penn State STAT 415, Lesson 10 §10.3: Def. 10.1 power; power function K(μ) = 1 − Φ(·) with α = K(μ0); lowering α raises β; §10.3.3 sample size from 1.645 + 1.28, rounded up, sha256:c5f223c1a3c5a2e6d52b58565b72fe663268e891d5fce901d6a4b6fb7e2138bb — https://online.stat.psu.edu/stat415/Lesson10.html; CAS Exam MAS-I Tables: normal (PDF p.3: 1.282, 1.645, 1.960; Φ(0.85) = 0.8023, Φ(0.86) = 0.8051), t by two-sided tail area (p.16: df 18, 0.02 → 2.552), F upper-tail areas (p.17: F(10, 5) 0.05 → 4.735; p.18: F(5, 18) 0.10), chi-square by lower-tail area (p.20: df 9, 0.950 → 16.92; df 24, 0.950 → 36.42, 0.990 → 42.98), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: No issues found. Medium: the MAS-I reading (Hogg, McKean & Craig) is not free and was not read, so the formulas rest on open references.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: both boxes now say they are for an upper-tailed test with known σ. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, hypothesis/Normal, power of the right-tailed test, σ known, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html
- note: The claims that did not change stand on the earlier passes in this log.
