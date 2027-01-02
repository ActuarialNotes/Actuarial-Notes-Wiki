---
target: Concepts/Mixing Distribution.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: all three examples recomputed before reading answers: p = 10/11, P(0) = 0.8264, P(1) = 0.1503 (also by numerical integration of the Poisson-Gamma mixture), Poisson 0.8187 / 0.1637, variance 0.22; posterior Gamma(5, 1/12), mean 0.4167 = (1/6)(1.5) + (5/6)(0.2); two classes P(0) = 0.81535, P(high | 0) = 0.2232; formulas converted between scale θ (page) and rate λ = 1/θ (Mahler & Dean); links resolve; verify_check clean
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008) — MAS-I syllabus reading, §1.3.3 pp.9-12 (Mixing Method; Gamma-mixed Poisson is negative binomial r = α, β = θ, Def. & Prop. 1.21; Example 1.24: for N(t), Λ = tλ is Gamma(α, tθ), so β = tθ), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Frees et al., Loss Data Analytics (open text, arXiv:1808.06718v1, 2018), §2.6 Mixture Distributions, PDF pp.49-50 (Gamma(α, θ)-mixed Poisson pmf = C(α+k−1, k)(1/(1+θ))^α(θ/(1+θ))^k), sha256:1df1831e7d67a072712a2945645b788f5974748143da267bb471b9a7bc3baf33 — https://arxiv.org/pdf/1808.06718; Mahler & Dean, 'Credibility', ch.8 of Foundations of Casualty Actuarial Science (SOA study note C-21-01), §5.2-5.4, PDF pp.96-98 (negative binomial k = α, p = λ/(λ+1) in the rate parametrisation), pp.100-103 (posterior Gamma α + C, λ + Y), pp.107-109 (Bühlmann K = λ, Z = Y/(Y + λ), equal to the Bayesian estimate for the Gamma-Poisson; footnote 56: conjugate priors of linear exponential families), sha256:bccdb7968ae276e041bf7f6eb5aea3aea473f1dc7739bc64352419c8a6a0f3c5 — https://www.soa.org/globalassets/assets/files/edu/C-21-01.pdf; Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slides pp.17-18 (mixed Poisson process: stationary, not independent, increments), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf; McNulty, 'The Pareto-Gamma Mixture', CAS E-Forum Spring 2021, §3.1 Gamma-Exponential Mixture (result is Lomax = Pareto Type II), PDF pp.4-5, sha256:9499f17119a493997b6d69881adf50ff61033b80a6c43788366c521407710432 — https://www.casact.org/sites/default/files/2023-03/McNulty_The_Pareto_Gamma_Mixture_EForum-Spring2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 and text references (Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2), PDF pp.3, 6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Linked from Exam MAS-I only. No findings. Notation: the page's negative binomial uses p = 1/(1 + θt) (failures-count form), Daniel uses r and β = θt, Mahler & Dean k and p = λ/(λ + 1) - the same distribution. 'Pareto' in the last bullet is the actuarial (Lomax / Pareto Type II) Pareto, which is what McNulty derives. The credibility bullet points at MAS-II material (Tse ch.6-9).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: Every formula against the sources, converting Mahler & Dean's rate λ to the page's scale θ = 1/λ. Examples recomputed in Python: 0.61405 + 0.11233 = 0.72638; 0.82645 and 0.15026 (also by integrating the gamma-mixed Poisson numerically), Poisson 0.81873 and 0.16375, variance 0.22, P(N ≥ 2) 0.0233 against 0.0175; weights 0.12281 and 0.08987, posterior 0.42255, mean 0.45353 against 0.35; 5/12 = 0.41667 by both routes. Links and headings resolve.
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008) — MAS-I syllabus reading, §1.3.3 pp.9-12 (Mixing Method Fact 1.17; Example 1.18 discrete Λ; Example 1.19 continuous Λ; Def. & Prop. 1.21 negative binomial pmf, mean rβ, variance rβ(1 + β); Example 1.22 gamma-mixed Poisson is negative binomial with r = α, β = θ; Example 1.24 N(t) uses scale tθ), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Mahler & Dean, 'Credibility', ch.8 of Foundations of Casualty Actuarial Science (SOA study note C-21-01), §5.2 PDF pp.96-98 (gamma-mixed Poisson; variance above the mean), §5.3 PDF pp.100-103 (prior and posterior; posterior gamma α + C, λ + Y with mean (α + C)/(λ + Y)), §5.4 PDF p.108 (Z = Y/(Y + λ); credibility estimate equals the posterior mean), sha256:bccdb7968ae276e041bf7f6eb5aea3aea473f1dc7739bc64352419c8a6a0f3c5 — https://www.soa.org/globalassets/assets/files/edu/C-21-01.pdf; Frees et al., Loss Data Analytics (open text, arXiv:1808.06718v1, 2018), §2.6 Mixture Distributions, PDF pp.49-50 (Example 2.6.1: posterior probability of a group given the count; gamma-mixed Poisson pmf), sha256:1df1831e7d67a072712a2945645b788f5974748143da267bb471b9a7bc3baf33 — https://arxiv.org/pdf/1808.06718v1; Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slide p.17 (mixed Poisson process: P(N = k) = ∫ e^(-λt)(λt)^k/k! g(λ)dλ), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 (PDF p.3) and text references Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Full pass on the rewritten page. No findings. High: every statement is in Daniel, the exam's own reading, or in the Mahler & Dean study note. The gamma-exponential (Pareto) statement checked against McNulty is no longer on the page.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the posterior mean and credibility form now say what they equal and that they need a gamma mixing distribution; the two forms were computed and agree. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Loss Data Analytics, Ch. Experience Rating Using Credibility Theory, 9.5.1 Gamma-Poisson Model, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html
- note: The claims that did not change stand on the earlier passes in this log.
