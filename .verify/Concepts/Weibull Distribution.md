---
target: Concepts/Weibull Distribution.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: formulas diffed against CAS table A.3.2.3 and A.1; variance from the table's E[X^k]; hazard, minimum, exponential link and inversion against Siegrist; LEV formula checked numerically (theta=2000, tau=0.5, x=3000: table formula 1385.19 = integral of S 1385.19); examples recomputed in python before comparing (P(X>5000) = 0.2057; mean 4000, Var 8.0e7, sd 8944; h(500) = 0.000500, h(5000) = 0.000158; series system P(T>3) = 0.6977, E[T] = 4.431; single sensor 0.9139, 8.862); links resolve exactly
- sources_checked: CAS Exam MAS-I Tables, Appendix A.3.2.3 Weibull (theta, tau): f(x) = tau (x/theta)^tau e^-(x/theta)^tau / x, F(x) = 1 - e^-(x/theta)^tau, E[X^k] = theta^k Gamma(1 + k/tau) for k > -tau, E[(X^x)^k] = theta^k Gamma(1+k/tau) Gamma[1+k/tau; (x/theta)^tau] + x^k e^-(x/theta)^tau, mode theta((tau-1)/tau)^(1/tau) for tau > 1 else 0, PDF p.12; A.1 incomplete gamma Gamma(alpha; x) = (1/Gamma(alpha)) int_0^x t^(alpha-1) e^-t dt, PDF p.8, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), §4 Special Distributions, 'Weibull' page: quantile F^-1(p) = b[-ln(1-p)]^(1/k); failure rate R(t) = k t^(k-1)/b^k, decreasing for k<1, constant for k=1, increasing for k>1; shape 1 = exponential with scale b; Z^k standard exponential; minimum of n iid Weibull(k, b) is Weibull(k, b/n^(1/k)), sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html; Frees et al., Loss Data Analytics (open text), Ch 3 'Modeling Loss Severity': §3.2.3 Weibull Distribution (hazard decreasing for shape < 1, constant for 1, increasing for > 1), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Tse, Nonlife Actuarial Models (Cambridge UP, 2009), publisher preview, printed Contents p.viii (PDF p.10): §2.2.3 Weibull distribution p.51, sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf
- note: All formulas agree with the CAS MAS-I table; all example numbers reproduce. Confidence medium: hazard-rate shape, the minimum-of-a-sample result and the inversion formula rest on Siegrist and Loss Data Analytics (rank 3). Tse's §2.2.3 notation not readable (contents only).

## [C-002] Notation slip in C-001's source and checks text
- entry_type: correction
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- locus: C-001 sources_checked / checks_run
- note: In C-001 (and the block's first source line) the limited expected value is written 'E[X^x]' / 'E[(X^x)^k]' / 'E[X^<limit>]'. The '^' there stands for the minimum operator (the tables' E[X ∧ x], E[(X ∧ x)^k]), not a power: read 'E[X^3000] = 840' as E[X ∧ 3000] = 840, and so on. The numbers and the table formulas cited are unchanged.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: g8-masi-check-A1-2026-10-30
- date: 2026-10-30
- status_set: verified
- confidence: high
- checks_run: diff check: Weibull-plot bullet added, frontmatter untouched; ln[-ln S(x)] = tau ln x - tau ln theta derived from S and matched to NIST 8.2.2.1 (slope = shape, intercept -shape ln scale), slope 1 exponential per Siegrist, early-point variability per NIST. masi-an-072's slope 0.6 not on the page. G8: MAS-I.
- sources_checked: CAS Exam MAS-I Tables, Appendix A.3.2.3 Weibull (theta, tau): f(x) = tau (x/theta)^tau e^-(x/theta)^tau / x, F(x) = 1 - e^-(x/theta)^tau, E[X^k] = theta^k Gamma(1 + k/tau) for k > -tau, E[(X^x)^k] = theta^k Gamma(1+k/tau) Gamma[1+k/tau; (x/theta)^tau] + x^k e^-(x/theta)^tau, mode theta((tau-1)/tau)^(1/tau) for tau > 1 else 0, PDF p.12; A.1 incomplete gamma Gamma(alpha; x) = (1/Gamma(alpha)) int_0^x t^(alpha-1) e^-t dt, PDF p.8, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), §4 Special Distributions, 'Weibull' page: quantile F^-1(p) = b[-ln(1-p)]^(1/k); failure rate R(t) = k t^(k-1)/b^k, decreasing for k<1, constant for k=1, increasing for k>1; shape 1 = exponential with scale b; Z^k standard exponential; minimum of n iid Weibull(k, b) is Weibull(k, b/n^(1/k)), sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html; Frees et al., Loss Data Analytics (open text), Ch 3 'Modeling Loss Severity': §3.2.3 Weibull Distribution (hazard decreasing for shape < 1, constant for 1, increasing for > 1), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; Tse, Nonlife Actuarial Models (Cambridge UP, 2009), publisher preview, printed Contents p.viii (PDF p.10): §2.2.3 Weibull distribution p.51, sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, 8.2.2.1 Weibull probability plotting: ln ln(1/[1 - F(t)]) = gamma ln t - gamma ln alpha; points line up roughly on a straight line with slope gamma; the first few points have more variability (fetched 2026-10-30) — https://www.itl.nist.gov/div898/handbook/apr/section2/apr221.htm; Siegrist, 5.38 The Weibull Distribution: reliability exp[-(t/b)^k], shape 1 is the exponential — https://www.randomservices.org/random/special/Weibull.html

## [F-001] Trap's title names a different mistake from the one it shows
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: trap 'Treating theta as a rate'
- claim: The trap is titled 'Treating theta as a rate', and shows the wrong value as e^(-5,000^0.5/2,000) = 0.9653.
- evidence: The CAS MAS-I Tables, A.3.2.3 (PDF p.12), give F(x) = 1 - e^(-(x/theta)^tau), so the correct 0.2057 is right. The wrong expression shown still divides by theta; its mistake is leaving theta outside the power. Treating theta as a rate would mean multiplying, e^(-(2,000 x 5,000)^0.5), which is practically 0. Both numbers on the page are computed correctly.
- source_rank: 1
- proposed_action: Retitle the trap to match what it shows, for example 'Leaving theta outside the power'.
- applied: false
- fingerprint: 6a09328cd652

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: density, distribution function and moments against the CAS table; hazard, inversion and minimum against Siegrist; tail weight against Loss Data Analytics; log-log line against NIST; examples recomputed first: 0.2057; mean 4,000, second moment 96,000,000, variance 80,000,000; hazards 0.000500 and 0.000158; 1,679.18; scale 125 and 0.1353; 0.9653; wiki-links resolve; math delimiters balanced
- sources_checked: CAS Exam MAS-I Tables (version 01/15/2018), Appendix A.3.2.3 Weibull (theta, tau), PDF p.12: density, distribution function, E[X^k] for k > -tau, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Random (randomservices.org), Ch.4 'The Weibull Distribution', reliability and quantile functions, failure rate k t^(k-1)/b^k and its direction, shape 1 is the exponential, minimum of n is Weibull with scale b/n^(1/k), sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html; Frees et al., Loss Data Analytics, Ch.3, §3.2.3: used for insurance claims and reliability; decreasing hazard and heavy tail for shape below 1, increasing hazard and light tail above 1, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; NIST/SEMATECH e-Handbook of Statistical Methods, §8.2.2.1 'Probability plotting', ln ln(1/[1 - F(t)]) is linear in ln t, with slope equal to the shape (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:386c4c2b8b318b062d1b9ec04d900addda242e768a8df04a9fd88cd409ed5ee6 — https://www.itl.nist.gov/div898/handbook/apr/section2/apr221.htm
- note: All formulas and examples agree with the sources. One nit open: the trap's title does not match the mistake it shows. Medium because the hazard rate, inversion and minimum rest on rank 3 sources; the distribution and its moments match the CAS table.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the minimum now names its shape and scale; the scale was recomputed for n=5. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, special/Weibull, minimum of independent Weibull variables, sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html
- note: The claims that did not change stand on the earlier passes in this log.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The trap is now titled 'Leaving θ outside the power', which is the mistake it shows. CAS MAS-I Tables, A.3.2.3 (PDF p.12), put θ inside the power.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Whole page. Distribution function, density and moments against the CAS table; hazard rate, inversion, the exponential case and the minimum of n against Siegrist; tail weight against Loss Data Analytics; the log-log line against NIST. Condition added to the minimum (i.i.d.) matches Siegrist. Recomputed: 0.2057; 4,000 and 80,000,000; 0.000500 and 0.000158; 1,679.18; scale 125 and 0.1353; 0.9653.
- sources_checked: CAS Exam MAS-I Tables, A.3.2.3 Weibull, PDF p.12, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; The Weibull Distribution, failure rate, quantile function, shape 1, minimum of n independent variables has scale b/n^(1/k), sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html; Chapter 3 Modeling Loss Severity | Loss Data Analytics, Loss Data Analytics §3.2.3, hazard and tail by shape, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; 8.2.2.1. Probability plotting, §8.2.2.1, Weibull plot is linear in ln t with slope equal to the shape, sha256:6e4af176ceecae7f7bc500fb1f183b24e093bb89b343714320a6ed8ac2c92a83 — https://www.itl.nist.gov/div898/handbook/apr/section2/apr221.htm
- note: Every formula and example agrees with the sources. F-001 is corrected: the trap's title now matches the mistake it shows.
