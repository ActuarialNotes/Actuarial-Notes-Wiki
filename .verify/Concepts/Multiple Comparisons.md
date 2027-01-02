---
target: Concepts/Multiple Comparisons.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: independent python recomputation before comparing: 1 - 0.95^6 = 0.2649, 1 - 0.95^10 = 0.4013; s_C = sqrt(2.25 x 0.5) = 1.0607; Bonferroni t(0.01, 18) = 2.5524, half-width 2.707 (C and E significant); Scheffé sqrt(5 x 2.196) = 3.3136, half-width 3.515 (only C); Scheffé constants checked both ways — contrasts sqrt((k-1)F(k-1, N-k)) per NIST, all linear combinations sqrt(k F(k, N-k)) per Levine/Hogg; Bonferroni df = N - k (NIST N - r); Tukey formula equivalent to NIST's (1/sqrt2) q sqrt(2/n); 2 table values diffed against the CAS tables PDF; all 4 wiki-link targets exist; 59 math spans render in KaTeX
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §7.4.7 'How can we make multiple comparisons?' (repeated pairwise tests do not hold the overall level; Tukey for all pairs, Scheffé for all contrasts, Bonferroni for a pre-selected set), sha256:892f9bcd3cedeea1b5fef1abe94cabebd821262c7f8953965f4d36dff6a778d9 (HTML with the per-request Cloudflare challenge <script> removed) — https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm; NIST/SEMATECH e-Handbook, §7.4.7.1 Tukey's method: exactly 1 - alpha for equal sample sizes, conservative for unequal; studentized range q = w/s; limits ybar_i - ybar_j ± (1/sqrt2) q(alpha; r, N-r) sigma_hat sqrt(2/n), sha256:32b171afa0472cdb878836b6686e71bd88d1dc45b80ab34d3ad1fa1ce55e43ae (Cloudflare <script> removed) — https://www.itl.nist.gov/div898/handbook/prc/section4/prc471.htm; NIST/SEMATECH e-Handbook, §7.4.7.2 Scheffé's method: contrast C = sum c_i mu_i, sum c_i = 0; s_C^2 = sigma_e^2 sum c_i^2/n_i; C_hat ± sqrt((r-1) F(alpha; r-1, N-r)) s_C; simultaneous coefficient exactly 1 - alpha, equal or unequal sizes; Tukey narrower when only pairwise comparisons are wanted, sha256:e588f8a8ce14072dc5b218945bd91575248143eb203bb3640070753d1809da8c (Cloudflare <script> removed) — https://www.itl.nist.gov/div898/handbook/prc/section4/prc472.htm; NIST/SEMATECH e-Handbook, §7.4.7.3 Bonferroni's method: pre-selected finite set, valid for equal and unequal sizes; inequality P(cap A_i) >= 1 - sum P(Abar_i); each interval at 1 - alpha/g; C_hat_i ± t(1 - alpha/(2g), N-r) s_C_i; Tukey has the edge for all pairs, Bonferroni may be better for a subset; better than Scheffé when the number of contrasts is about the number of factor levels; no method uniformly best, sha256:b697a7ab6254299c09af919a3884eee5e24df4f3b8663964e1a2236503986a2e (Cloudflare <script> removed) — https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm; Penn State STAT 502 (online course notes), Lesson 2 §2.3: type I error inflation from 6 comparisons, alpha = 1 - 0.95^6 = 0.2649; Fisher's LSD 'does not control alpha over an entire set of pairwise comparisons (the experiment-wise error rate)'; Tukey, Bonferroni and Scheffé all use 'multiplier * SE'; Tukey narrowest for pairwise only; Bonferroni better when contrasts are about as many as factor levels, sha256:11e95ea340db05e0e123d2d754c7ded754417518042dcf9144d43d3efbc83f77 — https://online.stat.psu.edu/stat502/Lesson02.html; Penn State STAT 503 (online course notes), Lesson 3 §3.3: 'If the F-test rejects the null hypothesis at level alpha, then there exists at least one contrast which would be rejected using the Scheffé procedure at level alpha'; Fisher's LSD 'does not control the family error rate'; Bonferroni uses alpha/g per test; Tukey slightly narrower than Bonferroni for all pairs, sha256:4f7b13b1c49514b1d3de4cc9c84669687d416b6853ae562a1b322d7cdd3ad9a2 — https://online.stat.psu.edu/stat503/Lesson03.html; Levine, STAT 517 Lecture 24 (Purdue, Spring 2016; course reading Hogg, McKean & Craig), PDF pp.6-9: Scheffé interval 'works simultaneously for all linear combinations' sum k_j mu_j with multiplier sqrt(b d), d = F(alpha; b, b(a-1)) — the all-linear-combinations form the page gives as sqrt(k F(alpha; k, N-k)), sha256:f84259546359e3b92d9a0e6f2de41a7f4b445a3063739fdbefe1047f5a9214ae — https://www.stat.purdue.edu/~mlevins/docs/stat517/Lecture24_STAT517.pdf; CAS Exam MAS-I Tables (version 01/15/2018): t two-sided tail 0.02, df 18 = 2.552 (PDF p.16); F(5,18) upper 0.10 = 2.196 (PDF p.18); no studentized-range table anywhere in the 20-page handout, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Hogg, McKean & Craig, Introduction to Mathematical Statistics, 8th ed. (Global Edition) — publisher eBook preview, Contents PDF p.9: §9.4 'Multiple Comparisons' p.539 (body not in preview), sha256:7fd80607a820477e03ff2c8f3469f5cfa57d095d766cbc29d39d723ef5a69a99 — https://api.pageplace.de/preview/DT0400.9781292264783_A39514650/preview-9781292264783_A39514650.pdf
- note: Every formula, condition and comparison claim is confirmed by rank-3 sources; Hogg §9.4 (the syllabus reading) is not freely available, so medium. Note for students: Levine's Hogg-based lecture states Scheffé in the all-linear-combinations form sqrt(b F(b, b(a-1))); the page leads with the contrasts form and gives the other as a labelled variant, which is correct. No exam page links this concept yet.

## [C-002] Inbound links added during this run
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- note: Correction to C-001's note ('No exam page links this concept yet'): while this pass ran, the working-tree Exam MAS-I (CAS).md gained [[Multiple Comparisons]] under Domain C 'Evaluating the Model' (line 192) and Concepts/ANOVA.md line 40 links it as the Tukey/Scheffé/Bonferroni follow-up to a rejected F test — consistent with this page and with NIST §7.4.7.

## [F-001] Scheffé is not always the widest for all pairs
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: 'Choosing a method', table row 'All pairwise differences, equal group sizes'
- claim: Tukey, which is exact, while Bonferroni is conservative and Scheffé is widest
- evidence: NIST e-Handbook §7.4.7.3 says Scheffé is always wider than Bonferroni 'unless the number of desired contrasts is at least twice the number of factors'. With small equal groups Bonferroni can be the widest for all pairs. For 3 groups of 2 at family confidence 95%, there are 3 pairs and 3 degrees of freedom. The CAS MAS-I table gives F(0.05; 2, 3) = 9.552, so the Scheffé multiplier is √(2 × 9.552) = 4.371. The Bonferroni multiplier is the t value with 0.05/6 in one tail, recomputed as 4.857. The order also reverses for 3 groups of 3 or 4, and for 4 to 6 groups of 2. Tukey being narrowest is not in doubt.
- source_rank: 3
- proposed_action: Say Scheffé is usually the widest, or drop the ranking of Scheffé against Bonferroni in this row.
- applied: false
- fingerprint: 66ef6028bb3e

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: family-wise error rate; contrasts and their standard error; Bonferroni, Scheffé and Tukey multipliers and coverage; F test and Scheffé link; choice table. Examples recomputed first: 0.401; standard error 1.061; Bonferroni 2.552 × 1.061 = 2.71 (C and E); Scheffé 3.314 × 1.061 = 3.51 (C only); Tukey 1.979 (group 3 against 1 and 4), with q(0.05; 4, 20) = 3.958 confirmed by numerical integration (upper tail 0.0500). Table values read in the CAS tables. Links checked.
- sources_checked: NIST/SEMATECH e-Handbook §7.4.7 multiple comparisons: procedures after the ANOVA F test; repeated pairwise tests do not hold the overall level, sha256:6f38716a174792e2408d854f75eefadb292978ed3782fd08aeda1885e4f5fc08 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm; NIST/SEMATECH e-Handbook §7.4.7.1 Tukey's method: studentized range q = w/s; limits ± (1/√2) q σ̂ √(2/n); coefficient exactly 1 − α for equal sizes, sha256:205097389cacdb72fba9a89ac81f6a288b0fda4a1d3730384de3276b116aacc2 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc471.htm; NIST/SEMATECH e-Handbook §7.4.7.2 Scheffé's method: contrasts, s² = σ̂² Σc²/n, multiplier √((r−1)F), coefficient exactly 1 − α for all contrasts, sha256:711d81d82cf8eb1b874a9ef2a895b1eea1770c26cd92cc03f402500ddc94b3a5 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc472.htm; NIST/SEMATECH e-Handbook §7.4.7.3 Bonferroni's method: Bonferroni inequality, t at 1 − α/(2g); equal or unequal sizes; Scheffé always wider than Bonferroni 'unless the number of desired contrasts is at least twice the number of factors', sha256:3f81e0be1435df84e2f475ebcc265da7794259b4ca34b656a2e54a47d3bc5c6e — https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm; Penn State STAT 502, Lesson 2: independent tests give 1 − 0.95⁶ = 0.2649; Tukey, Bonferroni and Scheffé all use multiplier × SE; Tukey narrowest for pairwise comparisons only; Scheffé the most conservative; contrast standard error, sha256:12731ead91378b779ed124062bce47906e5f435cec5623f63c165919d83d0573 — https://online.stat.psu.edu/stat502/Lesson02.html; Penn State STAT 503, Lesson 3 §3.3: if the F test rejects at α, at least one contrast is rejected by Scheffé; Fisher's LSD (ordinary t tests after the F test) does not control the family error rate; Bonferroni uses α/g, sha256:cd638de5b8ff1dfbb3d2f0d5388a0902f1c340d93f7adac3fef0279b26f98a52 — https://online.stat.psu.edu/stat503/Lesson03.html; CAS Exam MAS-I Tables: normal (PDF p.3: 1.282, 1.645, 1.960; Φ(0.85) = 0.8023, Φ(0.86) = 0.8051), t by two-sided tail area (p.16: df 18, 0.02 → 2.552), F upper-tail areas (p.17: F(10, 5) 0.05 → 4.735; p.18: F(5, 18) 0.10), chi-square by lower-tail area (p.20: df 9, 0.950 → 16.92; df 24, 0.950 → 36.42, 0.990 → 42.98), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One open minor issue: Scheffé is not always wider than Bonferroni for all pairs when groups are very small. Medium: the MAS-I reading (Hogg, McKean & Craig) is not free and was not read, so the formulas rest on open references.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the family-wise rate is now a formula, and Tukey intervals say equal group sizes. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., 2021), family-wise error rate, PDF p.568, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NIST/SEMATECH e-Handbook, Tukey's method, equal sample sizes, sha256:1c814b0bf394e173821e38acd093fb7b927aa90a776f9442c318aa6d15ef987c — https://www.itl.nist.gov/div898/handbook/prc/section4/prc471.htm
- note: The claims that did not change stand on the earlier passes in this log.
