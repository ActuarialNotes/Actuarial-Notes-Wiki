---
target: Concepts/Log-Linear Model.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: independence and saturated models, fitted counts y_i. y_.j/n, sampling-scheme equivalence, deviance and Pearson X2 with (I-1)(J-1) df, three-way hierarchy (AB+C = block/joint independence), logit equivalence checked against Rodriguez ch.5/6.2.5; D&B ch.9 section numbers against contents and outline; both examples recomputed in python before reading answers (mu 15/85/75/425, D=6.864, X2=7.624, 1 df crit 3.841; eta=ln425=6.052, alpha=-1.609, beta=-1.735, saturated interaction ln(2.077)=0.731) - all agree, including the four deviance terms; 6 links resolve; no exam page links this page
- sources_checked: Rodriguez, GLM lecture notes (Princeton), ch.5 Log-Linear Models for Contingency Tables, sha256:b98785861711e5e1355ef6f0f2d60e0f655b512c68dc73f295953527563444d2 — https://grodri.github.io/glms/notes/c5.pdf, sec.5.1 two-dimensional tables (independence as product of margins, fitted counts from row/column totals, deviance chi-square on (I-1)(J-1) d.f., Pearson's chi-squared as the traditional test, Poisson additive model equivalent to multinomial/product-binomial schemes) (PDF pp.1-8); secs.5.2.3-5.2.4 complete and block independence (PDF pp.12-13); Rodriguez, GLM lecture notes (Princeton), ch.6 Multinomial Response Models, sha256:f559d07ae73bdf381de5c19a9f0621419c635e5c6495c0135af940ae36807cbb — https://grodri.github.io/glms/notes/c6.pdf, sec.6.2.5 The Equivalent Log-Linear Model (parameter per group reproduces denominators, main effect per response category, main effects become interactions, logit parameters as differences) (PDF pp.6-7); Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018; MAS-I reading) — publisher eBook preview, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf, printed contents Ch.9 (9.3 contingency tables, 9.4 probability models: Poisson, multinomial, product multinomial; 9.5 log-linear models; 9.6 inference; 9.7 numerical examples) (PDF pp.11-12); CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), readings table (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf: Dobson & Barnett Chapters 1-9 excluding 6.3.3, 6.7, 6.8, 7.9 (Ch.9 wholly assigned)
- note: Clean pass at medium: formulas confirmed by Rodriguez (rank 3); Dobson & Barnett ch.9 (rank 2) checked only at contents level.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T22:10Z/g8C-chk
- date: 2026-10-30
- status_set: verified
- confidence: high
- checks_run: Diff check: git diff against HEAD (last verified bytes) confined to the body, frontmatter untouched; question files read, no numbers, scenario or answer on the page; page keeps the concept-definitions shape. G8: MAS-I. Added sentence (missing two-factor term = conditional independence; collapsed table can show association) checked against Rodriguez Ch.5 §5.2.5 p.14.
- sources_checked: Rodriguez, GLM lecture notes (Princeton), ch.5 Log-Linear Models for Contingency Tables, sha256:b98785861711e5e1355ef6f0f2d60e0f655b512c68dc73f295953527563444d2 — https://grodri.github.io/glms/notes/c5.pdf, sec.5.1 two-dimensional tables (independence as product of margins, fitted counts from row/column totals, deviance chi-square on (I-1)(J-1) d.f., Pearson's chi-squared as the traditional test, Poisson additive model equivalent to multinomial/product-binomial schemes) (PDF pp.1-8); secs.5.2.3-5.2.4 complete and block independence (PDF pp.12-13); Rodriguez, GLM lecture notes (Princeton), ch.6 Multinomial Response Models, sha256:f559d07ae73bdf381de5c19a9f0621419c635e5c6495c0135af940ae36807cbb — https://grodri.github.io/glms/notes/c6.pdf, sec.6.2.5 The Equivalent Log-Linear Model (parameter per group reproduces denominators, main effect per response category, main effects become interactions, logit parameters as differences) (PDF pp.6-7); Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018; MAS-I reading) — publisher eBook preview, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf, printed contents Ch.9 (9.3 contingency tables, 9.4 probability models: Poisson, multinomial, product multinomial; 9.5 log-linear models; 9.6 inference; 9.7 numerical examples) (PDF pp.11-12); CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), readings table (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf: Dobson & Barnett Chapters 1-9 excluding 6.3.3, 6.7, 6.8, 7.9 (Ch.9 wholly assigned); Rodriguez, GLM notes Ch.5 Log-Linear Models, §5.2.5 Partial Independence PDF p.14 (SE + SP: E and P conditionally independent given S, Pr{E,P|S} = Pr{E|S}Pr{P|S}; associated in a two-way crosstab through common dependency on S), sha256:b98785861711e5e1355ef6f0f2d60e0f655b512c68dc73f295953527563444d2 — https://grodri.github.io/glms/notes/c5.pdf

## [F-001] Fitted value described as the sum of the parameters, not its logarithm
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: The saturated model: "Each cell's fitted value is the sum of the parameters that apply to it"
- claim: The page says each cell's fitted value is the sum of the parameters that apply to it.
- evidence: The sum of the parameters is the logarithm of the expected count: log mu_ij = eta + alpha_i + beta_j (Rodríguez, GLM notes Ch.5 §5.1.3, PDF p.6, sha256:b98785861711e5e1355ef6f0f2d60e0f655b512c68dc73f295953527563444d2). The page's own equation just above says the same, and in its example the four parameters for the litigated, large cell add to ln 24 = 3.178, while the fitted count is 24.
- source_rank: 3
- proposed_action: Change to: The logarithm of each cell's fitted value is the sum of the parameters that apply to it.
- applied: false
- fingerprint: 8430ab45c4d5

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. All four examples recomputed in python before reading the answers: fitted counts 15, 85, 75, 425; D = 6.864 from terms 11.280, -8.506, -8.437, 9.095; X^2 = 7.624; interaction ln 2.0766 = 0.7307; for the 2x2x3 table AB+C has 6 parameters (6 d.f.) and AB+BC has 8 (4 d.f.), drop 9.9 on 2 d.f. Critical values 3.841, 5.991, 9.488, 12.592 computed and agree with the CAS table to its two decimals. Every row of the three-way table checked against §5.2. Links resolve.
- sources_checked: Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.5 Log-Linear Models for Contingency Tables, §5.1 PDF pp.1-9 (fitted counts y_i. y_.j / n; deviance (5.6) on (I-1)(J-1) d.f.; Pearson's statistic; additive and saturated Poisson models; Poisson counts given their total are multinomial, same fitted values and tests); §5.2.3-5.2.6 PDF pp.12-18 (complete, block and partial independence, uniform association, log odds ratio as the interaction term), sha256:b98785861711e5e1355ef6f0f2d60e0f655b512c68dc73f295953527563444d2 — https://grodri.github.io/glms/notes/c5.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B §B.3.2, PDF pp.6-7: nested models compared by the drop in deviance, chi-squared on the difference in parameters, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, Contents Ch.9, PDF pp.11-12 (§§9.3-9.7 contingency tables, probability models, log-linear models, inference); Table 1.1, PDF p.21: counts with categorical explanatory variables are fitted by log-linear models, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables (version 01/15/2018), chi-square table, PDF p.20, column 0.950: 3.84, 5.99, 9.49, 12.59 for 1, 2, 4, 6 d.f., sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; CAS Exam MAS-I Content Outline 2026, PDF p.6: Dobson & Barnett Chapters 1-9 (Ch.9 wholly assigned), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One open minor finding, F-001: a sentence says the fitted value is the sum of the parameters where it should say its logarithm. Formulas and examples are right. Medium: formulas rest on Rodríguez (rank 3), Dobson Ch.9 seen only at contents level.
