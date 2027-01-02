---
target: Concepts/Empirical Distribution.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Both examples recomputed in python before comparing: F_10 at 350/499/500/1000 = 0.3/0.3/0.6/0.7, sum 8,600, mean 860, sum of squares 6,159,000, variance 615,900, sd 784.79, n-1 version 684,333; E[X ^ 500] = 440, LER = 0.5116, Var-hat 0.024, SE 0.1549. Definition, binomial count, variance F(1-F)/n, consistency, n vs n-1 moments, plug-in principle, complete-data requirement and kernel smoothing checked against LDA and Siegrist. Links resolve; LaTeX balanced.
- sources_checked: Loss Data Analytics (Frees et al., open textbook), ch.4 §4.1.1.1-4.1.1.2: sample moment estimators (central moment divides by n; s^2 divides by n - 1 and is unbiased); E[g(X)] estimated by n^-1 sum g(X_i); F_n(x) = n^-1 sum I(X_i <= x), I(X <= x) Bernoulli; probability 1/n on each observation; discrete and right-continuous; kernel density estimators; product-limit (Kaplan-Meier) estimator for censored data, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Siegrist, Random, ch.6 §1 Estimators: for fixed y the empirical distribution function F_n(y) is the sample mean of 1(Y <= y), unbiased for F(y) and consistent; mean-square consistency implies consistency, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html; Loss Data Analytics, ch.3 Modeling Loss Severity, §3.4.1 Policy Deductibles: LER = (E(X) - E(Y^L))/E(X), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), reading list PDF p.6: Tse §11.1, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, printed contents PDF pp.10-13: §11.1.1 'Empirical distribution' (contents only; body not freely available), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf

## [F-001] Censored data: the proportion at or below x is still known below the censoring point
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: paragraph after the definition, "the proportion at or below $x$ is unknown"
- claim: With censored or truncated observations, the proportion at or below x is unknown.
- evidence: Too broad for right-censored data. Loss Data Analytics §4.3.2.2 (https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html): with X* = min(X, C_U), 'For values of x that are smaller than C_U, the indicator variable still provides an unbiased estimator of the distribution function before we reach the censoring limit', because I(X* ≤ x) = I(X ≤ x) for x < C_U. It fails only for x above the limit. Example: with a policy limit of 1,000, the proportion of losses at or below 500 is still known. The sentence is right for losses truncated from below, where the number of missing losses is unknown.
- source_rank: 3
- proposed_action: Limit the sentence: for right-censored data, the proportion is unknown only for x at or above the smallest censoring point.
- applied: false
- fingerprint: 2dcdb7d18e6a

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Definition, jumps, kernel smoothing, average of g(x_i), divisor n against n − 1, indicator argument for the binomial count, unbiasedness and variance F(1 − F)/n; loss elimination ratio as E[X ∧ d]/E[X]. Recomputed before comparing: F_10 at 350, 499, 500, 1,000 = 0.3, 0.3, 0.6, 0.7; mean 860; squared deviations 6,159,000, variance 615,900; capped sum 4,400, ratio 440/860 = 0.512; variance 0.024, standard error 0.155. All links and heading anchors resolve.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 7, 8 and 9 (PDF p.4); Hogg Domain B §§5.1, 6.1–6.5, 7.1 and Tse §§11.1, 12.1, 12.3 on the reading list (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Loss Data Analytics, ch.4: §4.1.1 sample moments, F_n as the average of indicators, step function with probability 1/n on each observation, kernel density estimator; §4.1.3 method of moments (gamma example) and starting values for maximum likelihood; §4.3.2 F_n with right-censored data, Kaplan–Meier, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Loss Data Analytics, ch.3 §3.4.1: loss elimination ratio = (E(X) − E(Y^L))/E(X), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Siegrist, Random, §6.1 Estimators: bias; mse = var + bias²; eff(U, V) = var(V)/var(U) for unbiased U, V; consistency = convergence in probability; mean-square consistent implies consistent (Markov); sample mean and empirical distribution function at a fixed y unbiased and consistent, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html
- note: Open minor: the censored-data sentence is too broad below the censoring point. Tse §11.1, the assigned reading, is not free and was not read. Medium: the formulas rest on open references of rank 3, because the MAS-I reading (Hogg, McKean & Craig, 8th ed.) is not free, and the worked examples are the vault's own.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now says the average estimates E[g(X)]. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Loss Data Analytics, Ch. Model Selection and Estimation, Example 4.1.1, nonparametric estimation, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html
- note: The claims that did not change stand on the earlier passes in this log.
