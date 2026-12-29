---
target: Concepts/Aggregate Loss Model.md
created: 2026-10-04
---

## [F-001] Compound Poisson stated as if it required exponential severities
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: bullet 4 (compound Poisson / MGF), line 25
- claim: When $N \sim \text{Poi}(\lambda)$ and $X_i \sim \text{Exp}(\theta)$: $S$ has a compound Poisson distribution; the MGF is $M_S(t) = \exp(\lambda(M_X(t) - 1))$.
- evidence: Daniel (CAS study note, MAS-I reading), Definition 1.8 (PDF p.6-7): a compound Poisson process needs only a Poisson claim process and iid severities independent of it; Example 1.10 (PDF p.7) is a compound Poisson process with Binomial(8, 0.2) severities. Loss Data Analytics v1.1 §5.3.1 (ChapAggLossModels.html) derives M_S(t) = P_N[M_X(t)] and, for N ~ Poi(lambda), M_S(t) = e^{lambda(M_X(t)-1)} for a general severity X. The exponential clause adds a condition neither the definition nor the MGF needs, so a reader would not apply the compound Poisson MGF to a gamma, Pareto or discrete severity. Deleting the clause leaves the page saying exactly what both sources say.
- source_rank: 2
- proposed_action: Delete "and $X_i \sim \text{Exp}(\theta)$" so the bullet reads: when N ~ Poi(lambda), S is compound Poisson with M_S(t) = exp(lambda(M_X(t) - 1)).
- applied: true
- fingerprint: 1563341bf51e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- resolves: F-001
- status: resolved
- note: Clause deleted in this change (a deletion only, no new wording): the bullet now reads "When N ~ Poi(lambda): S has a compound Poisson distribution; the MGF is M_S(t) = exp(lambda(M_X(t) - 1))", which is Daniel Definition 1.8 (PDF p.6-7) and Loss Data Analytics §5.3.1 Poisson special case word for word in substance.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: Definitions, E[S], Var[S], Poisson simplification and MGF against Daniel Def 1.8 / Fact 1.11 and LDA §5.1, §5.3.1; collective-risk-model name against LDA §5.1; normal approximation condition against Daniel PDF p.7. Examples recomputed in python before reading the page answers: E[S] = 50,000, Var(S) = 9,000,000 + 25,000,000 = 34,000,000; sigma = 5830.95, z = 0.8575, 1 - Phi(z) = 0.1956 (page 0.1955 with Phi(0.858) = 0.8045) - agree. Links ([[Normal Distribution]], [[Central Limit Theorem (CLT)]]) resolve exact; figure embed exists and its builder (figures_exam_mas_i.py, compound Poisson-gamma layers, gamma(n*shape) for n claims) is correct. Exam usage: MAS-I B6, MAS-II credibility for aggregate loss, Exam 8 aggregate loss distributions all use the same collective-risk sense - no CAS/SOA difference.
- sources_checked: Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008), §1.2 Definition 1.8 and Examples 1.9-1.10 (PDF p.6-7), Fact 1.11 E[S] = E[N]E[X], Var[S] = E[N]Var[X] + Var[N]E[X]^2 = E[N]E[X^2] and the normal approximation when E[N] is large (PDF p.7-8), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Frees & Johnson (eds.), Loss Data Analytics, Version 1.1 (Aug 2020, open textbook), Ch.5 Aggregate Loss Models: §5.1 collective risk model, §5.3.1 E(S_N) = mu E(N), Var(S_N) = sigma^2 E(N) + mu^2 Var(N), M_S(t) = P_N[M_X(t)] and the Poisson case e^{lambda(M_X(t)-1)}, Var = lambda E(X^2), sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B task 6 "Model insurance claims in aggregate" (PDF p.4), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: F-001 (major, compound Poisson stated as requiring exponential severities) fixed in this change by deleting the clause. Medium: the MGF and the collective-risk-model name rest on a rank-3 open text; Tse §1.1 (the MAS-I reading) is not free and was not read.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: high
- checks_run: Re-pass after reading the Tse 2009 publisher preview (the MAS-I reading) later in the same run: every formula and condition on the page now traced to Tse §1.5.1 (Thm 1.4, Thm 1.6, eq. 1.79, the compound Poisson definition) and Daniel Def 1.8 / Fact 1.11, both rank 2; the collective-risk-model name to Tse contents §3.1/§3.3. Page as fixed under F-001 (exponential clause deleted) matches Tse word for word in substance. Worked examples: own examples, recomputed in python (50,000; 34,000,000; sigma 5830.95; z 0.8575; 0.1956 vs page 0.1955) - agree.
- sources_checked: Tse, Nonlife Actuarial Models: Theory, Methods and Evaluation (Cambridge UP, 2009), publisher preview: §1.1 aggregate claim = frequency x severity (PDF p.22), §1.5.1 compound distribution - "A compound Poisson distribution is a compound distribution where the primary distribution is Poisson, for any secondary distribution" (PDF p.39), Theorem 1.4 M_S(t) = M_N[log M_X(t)] (PDF p.41), Theorem 1.6 E(S) = mu_N mu_X, Var(S) = mu_N sigma_X^2 + sigma_N^2 mu_X^2 and eq. 1.79 Var(S) = lambda E(X^2), "holds ... whether X is discrete or continuous" (PDF p.45-46), contents §3.1 / §3.3 collective risk model and §3.3.3 its approximations (PDF p.10), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008), §1.2 Definition 1.8 and Examples 1.9-1.10 (PDF p.6-7), Fact 1.11 and the normal approximation when E[N] is large (PDF p.7-8), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Frees & Johnson (eds.), Loss Data Analytics, Version 1.1 (Aug 2020, open textbook), Ch.5 §5.1 collective risk model, §5.3.1 moments and mgf incl. the Poisson case, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B task 6 (PDF p.4), Tse §1.1 assigned (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Supersedes the medium pass earlier in this run: the syllabus textbook (Tse §1.5.1, in the publisher preview) confirms every claim, so confidence is high. Tse §1.5 itself is not on the 2026 MAS-I reading list (only §1.1 is); the compound Poisson material MAS-I tests comes through Daniel.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:21Z/714a
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: Delta only (older content verified 2026-10-04 against Tse/Daniel/Frees, unchanged). New bullets: E[(S-A)+]/E[S] is Fisher's insurance charge phi(r) at r = A/E (PDF p.57), named on the linked Aggregate Excess of Loss page as Clark's excess charge factor (consistency, rank 4); Table M tabulates the charge by entry ratio and its areas are drawn in a Lee diagram (PDF pp.57-58).
- sources_checked: Tse, Nonlife Actuarial Models: Theory, Methods and Evaluation (Cambridge UP, 2009), publisher preview: §1.1 aggregate claim = frequency x severity (PDF p.22), §1.5.1 compound distribution - "A compound Poisson distribution is a compound distribution where the primary distribution is Poisson, for any secondary distribution" (PDF p.39), Theorem 1.4 M_S(t) = M_N[log M_X(t)] (PDF p.41), Theorem 1.6 E(S) = mu_N mu_X, Var(S) = mu_N sigma_X^2 + sigma_N^2 mu_X^2 and eq. 1.79 Var(S) = lambda E(X^2), "holds ... whether X is discrete or continuous" (PDF p.45-46), contents §3.1 / §3.3 collective risk model and §3.3.3 its approximations (PDF p.10), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008), §1.2 Definition 1.8 and Examples 1.9-1.10 (PDF p.6-7), Fact 1.11 and the normal approximation when E[N] is large (PDF p.7-8), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Frees & Johnson (eds.), Loss Data Analytics, Version 1.1 (Aug 2020, open textbook), Ch.5 §5.1 collective risk model, §5.3.1 moments and mgf incl. the Poisson case, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B task 6 (PDF p.4), Tse §1.1 assigned (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.3 §2.2 insurance charge phi(r) as a ratio to expected loss, PDF p.57; Table M by entry ratio PDF pp.57-58, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf
- note: Link bullet added for Exam 8; checked against Fisher.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: Every formula and condition on the rewritten page against the sources. Four worked examples recomputed in Python: 50,000 and 9,000,000 + 75,000,000 = 84,000,000; Poisson 34,000,000; sd 5,830.95, z 0.8575 rounded to 0.86, table Phi(0.86) = 0.8051, tail 0.1949 (unrounded z gives 0.1956); deductible 632.12 and 367.88 by summing the Poisson pmf. Figure rendered: 12 claims sum to 84,000 = 12 x 7,000. Links, headings and embed resolve.
- sources_checked: Tse, Nonlife Actuarial Models: Theory, Methods and Evaluation (Cambridge UP, 2009), publisher preview, §1.1 aggregate claim = frequency x severity (PDF p.22), §1.5.1 eq. 1.60 S = X1 + ... + XN with N independent of the iid X, and "A compound Poisson distribution is a compound distribution where the primary distribution is Poisson, for any secondary distribution" (PDF p.39), Theorem 1.6 mean and variance and eq. 1.79 Var(S) = lambda E(X^2) (PDF p.45), valid for discrete or continuous X (PDF p.46), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; Daniel, "Poisson processes (and mixture distributions)", CAS Study Note (June 2008) — MAS-I syllabus reading, Definition 1.8 incl. S = 0 when N = 0 (pp.6-7), Fact 1.11 and the normal approximation when E[N] is large (p.7), Example 1.12 (p.8), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf; Frees & Johnson (eds.), Loss Data Analytics, Version 1.1 (Aug 2020, open textbook), Ch.5, §5.1 collective risk model and its independence assumptions, §5.3.2 Stop-loss Insurance: E(S - d)+ = E(S) - E(S ^ d), sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.3 §2.2 insurance charge phi(r) at entry ratio r (loss divided by expected loss), PDF pp.57-58, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B task 6 (PDF p.4), Tse §1.1 assigned (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Full pass on the rewritten page. No findings. The aggregate deductible section is new and matches Loss Data Analytics §5.3.2 and Fisher Ch.3 §2.2.
