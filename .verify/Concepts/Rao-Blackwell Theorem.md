---
target: Concepts/Rao-Blackwell Theorem.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Both examples recomputed in python before comparing: E[1{X1=0} | Y=y] = (4/5)^y derived independently, Y = 4 for data 0,2,1,0,1, (0.8)^4 = 0.4096, MLE e^{-0.8} = 0.4493; exponential E[X1|Y] = Y/8 = 1,500 with variance theta^2/8 vs theta^2. Variance identity is the law of total variance (Siegrist). Theorem statements, completeness definition, Lehmann-Scheffe, exponential-family completeness and the CRLB comparison checked against Siegrist. Links resolve; LaTeX balanced.
- sources_checked: Siegrist, Random, ch.6 §6 Sufficient, Complete and Ancillary Statistics: Rao-Blackwell theorem (E(V|U) a statistic because U is sufficient, unbiased, uniformly better); completeness definition (E_theta[r(U)] = 0 for all theta implies P_theta[r(U) = 0] = 1); Lehmann-Scheffe theorem and its proof via Rao-Blackwell; Poisson: Y = sum X_i complete and sufficient, UMVUE of P(X = 0) = e^-theta is ((n-1)/n)^Y; gamma with known shape: Y complete for the scale; exponential families: natural statistic sufficient and complete, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html; Siegrist, Random, ch.6 §5 Best Unbiased Estimators: UMVUE definition; an unbiased estimator attaining the Cramer-Rao lower bound must be a UMVUE, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html; Siegrist, Random, ch.3 §7 Conditional Expected Value: var(Y) = E[var(Y|X)] + var[E(Y|X)], sha256:23e328f9ee55e32522905aba62841f2920eef0d32fb68d7fbb1f4e0b0eaf62f6 — https://www.randomservices.org/random/expect/Conditional.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), reading list PDF p.6: Hogg Domain B §§7.1-7.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Hogg, McKean & Craig, Introduction to Mathematical Statistics 8th ed. (Global Ed.), publisher preview, contents PDF pp.6-8: §7.3 'Properties of a Sufficient Statistic', §7.4 'Completeness and Uniqueness' (p.444), §7.5 'The Exponential Class of Distributions' (p.449) (contents only), sha256:7fd80607a820477e03ff2c8f3469f5cfa57d095d766cbc29d39d723ef5a69a99 — https://api.pageplace.de/preview/DT0400.9781292264783_A39514650/preview-9781292264783_A39514650.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Whole page read against the sources. Rao-Blackwell for theta and for a function of theta, total expectation and total variance, why sufficiency is needed, completeness definition, uniqueness, Lehmann-Scheffe and both ways to find the estimator, failure without completeness, whole sample always sufficient. Examples recomputed first: 12,000/8 = 1,500 with variance theta^2/8; E[X_1 - X_2] = 0 so the pair is not complete; (4/5)^t derived and checked numerically for t = 0 to 4, giving 0.8^4 = 0.4096, which matches the published ((n-1)/n)^Y. Links, headings and math delimiters checked.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Siegrist, Random: Sufficient, Complete and Ancillary Statistics, §6.6: definition by the conditional distribution; Fisher–Neyman factorization; MLE and posterior as functions of a sufficient statistic; Rao–Blackwell; completeness; Lehmann–Scheffé; Bernoulli, Poisson, normal, gamma, uniform cases; exponential families, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html; Siegrist, Random: Best Unbiased Estimators, §6.5: UMVUE definition; Cramér–Rao bound and its assumption; random-sample version; an unbiased estimator attaining the bound is a UMVUE; Poisson, normal, gamma (k = 1 exponential), uniform cases; best linear unbiased estimator has weights 1/n for equal variances, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html; Siegrist, Random: Conditional Expected Value, §3.7: E[E(Y|X)] = E(Y); var(Y) = E[var(Y|X)] + var[E(Y|X)], sha256:23e328f9ee55e32522905aba62841f2920eef0d32fb68d7fbb1f4e0b0eaf62f6 — https://www.randomservices.org/random/expect/Conditional.html; Shao, UW–Madison Stat 609 Lecture 24: Completeness, slide 3 completeness; slide 6 X_(n) complete and sufficient for uniform(0,θ); slide 9 Theorem 6.2.25, exponential-family statistic sufficient always and complete when the parameter space contains an open set; slide 10 normal pair (ΣX_i, ΣX_i²) and one-to-one functions, sha256:ef589e88120335466f7658d99d2cbe5c2f05b6fcb0adf98b048a4e0e9c8f7cbd — https://pages.stat.wisc.edu/~shao/stat609/stat609-24.pdf; Shao, UW–Madison Stat 610 Lecture 4: UMVUE, slide 12 Rao–Blackwell; slide 14 Lehmann–Scheffé (unique UMVUE; fails when T is only minimal sufficient) and UMVUE (1 + 1/n)X_(n) for uniform(0,θ), sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf; Shao, UW–Madison Stat 610 Lecture 5: Functions of sufficient and complete statistics, slides 2–5: solving for an unbiased function of T, or conditioning any unbiased W on T; Poisson, normal (X̄ for μ, S² for σ²) examples, sha256:bd30cfa269419ed073032c8fe12b3919c8cf644ebfdd8efb440656066410e57c — https://pages.stat.wisc.edu/~shao/stat610/stat610-05.pdf
- note: No issues found. The exam's own reading, Hogg, McKean & Craig (8th ed.), is not free and was not read, so the formulas rest on open university references.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the Lehmann–Scheffé box now says T is complete and sufficient. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Shao, Stat 610 Lecture 4, Theorem 7.3.23, slide 14, sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf; Siegrist, Random, point/Sufficient, complete statistics, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html
- note: The claims that did not change stand on the earlier passes in this log.
