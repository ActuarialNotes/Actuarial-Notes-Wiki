---
target: Concepts/Intensity Function.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: both examples recomputed before reading answers: m(6) = 9, m(1) = 0.5, e^{-0.5} = 0.6065, m(4) − m(2) = 2.5 + 2.5 = 5, e^{-5}5²/2 = 0.0842; given N(6) = 3, p = 2/9, mean 0.667, (7/9)³ = 0.4705 (integrals also done numerically); links resolve; verify_check clean
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008) — MAS-I syllabus reading, Def. & Prop. 1.2 p.4 (rate (or intensity) function, mean-value function m, increments Poisson with mean ∫λ), Example 1.3 p.4 (λ(t) = 2t), Example 1.7 p.6 (first-event survival exp(−∫λ), λ as force of mortality µ, 'which is why λ is also called the intensity function'), Fact 1.13 and §1.4.3 pp.9, 14 (thinning), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slide p.10 Definition 5.4a (Ross's o(h) form: P(N(t+h) − N(t) = 1) = λ(t)h + o(h), P(≥ 2) = o(h)), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf; Siegrist, Random (randomservices.org, HTML fetched 2026-10-04), ch.13 The Poisson Process, 'Non-homogeneous Poisson Processes' (rate function, mean function, T_1 density r(t)e^{-m(t)}, failure rate), sha256:ab27d84736959d91325dc48823d4e0df83bead12355c73830a28dc427de16aaf — https://www.randomservices.org/random/poisson/Nonhomogeneous.html; Siegrist, Random (randomservices.org, HTML fetched 2026-10-04), ch.13 The Poisson Process, 'Poisson Processes on General Spaces', 'The Distribution of the Random Points' (given N(A) = n the points are independent, each distributed as μ restricted to A; N(B) given N(A) = n binomial(n, μ(B)/μ(A))), applied with μ = m, sha256:cdc957a1fb433c343ee4654af5350259baf15fcc37acbb4acf2c5a50077b6567 — https://www.randomservices.org/random/poisson/General.html; Sigman, 'Non-stationary Poisson processes and Compound (batch) Poisson processes', Columbia IEOR 4404 notes (2013), §1.1 The non-stationary case: Thinning, PDF pp.1-2, sha256:91ae1398bbf6f852a48bac75670d19e25cc6369d31f0cb1579627d1c09b80dd4 — http://www.columbia.edu/~ks20/4404-Sigman/4404-Notes-NSP.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 and text references (Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2), PDF pp.3, 6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Linked from Exam MAS-I only. No findings. The '(Ross)' attribution of the o(h) definition is checked against Huang's Ross-based slides (Ross Def. 5.4), not Ross itself. 'The n event times are independent with density λ(s)/m(t)' describes the unordered times, as Siegrist's 'Poisson Processes on General Spaces' page phrases it; the ordered times are their order statistics.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Every formula against the sources. Examples recomputed in Python: 3e^(-3) = 0.14936; split integral 2.5 + 2.5 = 5, e^(-5) 5²/2 = 0.08422; m(6) = 9, m(2) = 2, 3 x 2/9 = 0.667, (7/9)³ = 0.47051. Links and headings resolve.
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008) — MAS-I syllabus reading, §1.1 pp.3-4 (rate (or intensity) function; integrate it for the average number of events), Def. & Prop. 1.2 p.4 (increment Poisson with mean ∫λ, mean-value function m), Example 1.3 p.4 (λ(t) = 2t), Example 1.7 p.6 (why λ is called the intensity function), Fact 1.25 p.13 (constant rate: mean λh), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slide p.10 Definitions 5.4a and 5.4b (P(one event in h) = λ(t)h + o(h), P(two or more) = o(h), increments Poisson(m(t + s) − m(s))), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf; Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Poisson Process, 'Non-homogeneous Poisson Processes' (rate function, mean function, rate per unit time), sha256:ab27d84736959d91325dc48823d4e0df83bead12355c73830a28dc427de16aaf — https://www.randomservices.org/random/poisson/Nonhomogeneous.html; Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Poisson Process, 'Poisson Processes on General Spaces' (given N(A) = n the points are independent; N(B) binomial(n, μ(B)/μ(A)); the nonhomogeneous process is this process with measure m, of density r), sha256:cdc957a1fb433c343ee4654af5350259baf15fcc37acbb4acf2c5a50077b6567 — https://www.randomservices.org/random/poisson/General.html; Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Poisson Process, 'The Poisson Distribution' (constant rate: N_s given N_t = n binomial(n, s/t)), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 (PDF p.3) and text references Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Full pass on the rewritten page. No findings. Medium: the o(h) form and the event times given the count rest on Ross-based slides and Siegrist, since Ross is not freely available. The independent event times are the unordered ones, as Siegrist states it.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the formula now names its probability: the event falls in (a, b], given one event by t. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, poisson/Nonhomogeneous, distribution of arrivals, mean function m, sha256:ab27d84736959d91325dc48823d4e0df83bead12355c73830a28dc427de16aaf — https://www.randomservices.org/random/poisson/Nonhomogeneous.html; Siegrist, Random, poisson/General, conditional uniformity with respect to the mean measure, sha256:cdc957a1fb433c343ee4654af5350259baf15fcc37acbb4acf2c5a50077b6567 — https://www.randomservices.org/random/poisson/General.html
- note: The claims that did not change stand on the earlier passes in this log.
