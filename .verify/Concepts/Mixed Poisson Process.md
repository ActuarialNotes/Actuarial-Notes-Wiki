---
target: Concepts/Mixed Poisson Process.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: both examples recomputed before reading answers: Var = 0.20 + 0.04 = 0.24 (ratio 1.2); two-class mix E[Λ] = 0.20, Var(Λ) = 0.01, Var(N) = 0.21; variance formula checked against the conditional-variance rule; figure checked against generator (Poisson pmfs at Λ = 2, 4, 8 and their equal-weight mixture); links and embed resolve; verify_check clean
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008) — MAS-I syllabus reading, §1.3.3 pp.9-12 (Mixing Method; Poisson mixed over a Gamma(α, θ) is negative binomial r = α, β = θ; Examples 1.23-1.24: mixtures of Poisson processes, insureds' rates varying randomly), p.7 (conditional variance formula), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slides pp.17-18 §5.4.3 conditional (mixed) Poisson process: stationary increments, increments in general not independent, sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf; Mahler & Dean, 'Credibility', ch.8 of Foundations of Casualty Actuarial Science (SOA study note C-21-01), §5.2 The Gamma-Poisson Model, PDF pp.95-98 (mixed distribution negative binomial; variance > mean), §5.3 Bayesian analysis, PDF pp.100-103 (observed claims update the insured's expected frequency), sha256:bccdb7968ae276e041bf7f6eb5aea3aea473f1dc7739bc64352419c8a6a0f3c5 — https://www.soa.org/globalassets/assets/files/edu/C-21-01.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §4.6.2 footnote 5 (variance much higher than mean = overdispersion) and §4.6.3 (negative binomial regression), book pp.169-170 (PDF pp.179-180), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Frees et al., Loss Data Analytics (open text, arXiv:1808.06718v1, 2018), §2.4 MLE for the (a,b,0) class, PDF p.45 (if sample mean < sample variance the negative binomial gives the higher likelihood), sha256:1df1831e7d67a072712a2945645b788f5974748143da267bb471b9a7bc3baf33 — https://arxiv.org/pdf/1808.06718; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 and text references (Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2), PDF pp.3, 6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Linked from Exam MAS-I only. No findings. Mixed Poisson processes are on MAS-I through Daniel §1.3.3 (Ross §5.4.3, where Huang's slides take the dependent-increments remark from, is not on the 2026 outline). The Bayesian Credibility link points at MAS-II material (Tse ch.6-9) - a cross-exam link, not an error.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Mean and variance formulas re-derived from Daniel's conditional variance rule; Cov = st·Var(Λ) derived from conditional independence given Λ and checked by simulation of 200,000 gamma-mixed insureds (0.082 against 0.08; variance 0.243 against 0.24; P(0) 0.833). Examples recomputed first: 0.2, 0.05, 0.01, 0.21; α = 1, θ = 0.2, variance 0.24, 1/1.2 = 0.8333; covariance 0.08; 0.63339, 0.18196, 0.81535, 0.2232, 0.1893 against a prior mean of 0.22; two-year variance 0.44. All agree. Links and embed resolve.
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008; MAS-I reading), p.7 (conditional variance formula), pp.9-12 §1.3.3 (mixtures; insureds with randomly varying λ; 1.20-1.21 gamma and negative binomial moments; Examples 1.22-1.24: r = α, β = θ, and αθ scaled by t), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11, following Ross ch.5, slides 17-18, §5.4.3: definition of the conditional (mixed) Poisson process, stationary increments, increments not independent in general, sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf; Mahler & Dean, 'Credibility', ch.8 of Foundations of Casualty Actuarial Science (SOA study note C-21-01), §5.3, PDF pp.100-101: the insured's claims update its expected frequency; 0 claims lowers it, 5 claims raises it, sha256:bccdb7968ae276e041bf7f6eb5aea3aea473f1dc7739bc64352419c8a6a0f3c5 — https://www.soa.org/globalassets/assets/files/edu/C-21-01.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain A tasks 1-2 (PDF p.3); Daniel on A1-5 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Full pass after the rewrite; no findings. Medium: the covariance formula is a derivation from sourced properties, not a line printed in a source. ISLR and Loss Data Analytics are dropped because the overdispersion lines they supported are gone.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now says the gamma mixture is negative binomial with r = α and β = θt. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Daniel, Poisson Processes (and Mixture Distributions), CAS MAS-I study note, pp.11-12, sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf
- note: The claims that did not change stand on the earlier passes in this log.
