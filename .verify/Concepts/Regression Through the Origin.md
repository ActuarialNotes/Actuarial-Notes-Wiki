---
target: Concepts/Regression Through the Origin.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: independent python recomputation of both examples before comparing (ex.1 sum xy 3850, sum x^2 5500, b 0.70, residuals 3, 1, -2, 1.5, -1 summing to 2.5, s^2 4.3125, se 0.0280, CI (0.622, 0.778); with intercept b0 2.75, se 1.950, t 1.41 on 3 df; ex.2 OLS 2.6 + 4.7x, SSE 23.60, R^2 0.974, intercept t 0.41; RTO b 4.878, SSE 24.93, R^2 about zero 0.99897 = sum yhat^2/sum y^2, centred 0.9725, RSE 2.50 vs 2.80); variance, df n-1 and CI checked against LibreTexts; R^2 caveats, df n/k/n-k and the residual/decomposition claims against Eisenhauer and R's summary.lm; factor-coding and GLM bullets against Rodríguez; 3 t-table values diffed against the CAS tables PDF; all 9 wiki-link targets exist; 68 math spans render in KaTeX
- sources_checked: Larsen, Generalized Linear Models, CAS Study Note (rev. 6/29/2016), 'Regression Through the Origin', PDF p.1: intercept zero or left out; dropped when its test shows it not significantly different from zero; 'can lead to non-intuitive results'; for a general linear model it implies a zero response when all explanatory variables are zero, 'which may not yield sensible results', sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; Paul, D., 'Regression through the origin', Statistics LibreTexts (UC Davis), pageRevision 10, last modified 17 Aug 2020: proportional response / profit vs sales / insignificant intercept; errors uncorrelated, mean 0, variance sigma^2; b = sum XY / sum X^2, E(b) = beta; SSE = sum Y^2 - b^2 sum X^2; MSE = SSE/(n-1) unbiased, d.f. n-1; Var(b) = sigma^2/sum X^2; CI b ± t(1-alpha/2; n-1) s(b); SSTO = sum Y^2 with n d.f., SSR 1 d.f., sha256:1ab7ee828c0be9b0fc905be543dbc26e7f96577fc9086a72712491b866017b78 (HTML as fetched; the page embeds per-request session tokens) — https://stats.libretexts.org/Bookshelves/Computing_and_Modeling/Supplemental_Modules_(Computing_and_Modeling)/Regression_Analysis/Simple_linear_regression/Regression_through_the_origin; Eisenhauer, J.G., 'Regression through the Origin', Teaching Statistics 25(3):76-80 (2003), doi:10.1111/1467-9639.00136 (metadata confirmed via Crossref): pp.76-77 a priori zero intercept, Hocking 'if the data are far from the origin, we have no evidence that the linearity applies'; p.77 RTO residuals usually have a nonzero mean and the cross-product term is nonzero, so the usual decomposition fails; p.78 centred R^2 can be negative; R^2 = sum Yhat^2/sum Y^2 is non-negative and 'equals or exceeds' the centred measure; d.f. n, k, n-k; p.79 packages disagree (Excel vs SPSS), SPSS: about-the-origin R^2 'CANNOT be compared'; p.80 compare RTO with OLS by the OLS constant's p-value and the two standard errors. Copy read: third-party repost of the publisher PDF at https://web.ist.utl.pt/~ist11038/compute/errtheory/,regression/regrthroughorigin.pdf, sha256:78184c18dc1d766a484a68353985493c5d3a8d7a4996dcdb3dfc747f554335d5; R documentation, stats::summary.lm, Value 'r.squared': R^2 = 1 - sum R_i^2 / sum (y_i - y*)^2, 'where y* is the mean of y_i if there is an intercept and zero otherwise', sha256:52be4406a547f6a905ee71eb8737033c90e339e8ff7147af116cb4b2d6376c2c — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/summary.lm.html; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 §2.8, PDF p.43 (the dummies for every level add up to the constant) and p.47 (alternative: drop the constant and give each group its own intercept), sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; App. B §B.1.2, PDF p.3: eta = g(mu) = x'beta, mu = g^-1(x'beta), log and logit links, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; CAS Exam MAS-I Tables (version 01/15/2018), t table two-sided tail 0.05: df 4 = 2.776, df 3 = 3.182 (PDF p.16), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: Every claim and number checks. The syllabus reading (Larsen) covers only the definition and when to drop the intercept, so the formulas and R^2 caveats rest on rank-3 sources; hence medium. Citation judgement on the writer's source: Eisenhauer (2003) is a peer-reviewed article and acceptable as a rank-3 source when cited by its journal reference and DOI; the web.ist.utl.pt copy is a third-party repost of the publisher's PDF in a personal faculty directory, not an author or publisher copy, so it is recorded only as the copy read (with its digest), never as the citation itself. No exam page links this concept yet.

## [C-002] Inbound link added during this run
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- note: Correction to C-001's note ('No exam page links this concept yet'): while this pass ran, the working-tree Exam MAS-I (CAS).md gained [[Regression Through the Origin]] under Domain C 'Specifying the Model' (line 186), matching its assignment in Larsen's study note (PDF p.1), which the 2026 outline lists for C1-C9.

## [F-001] Recoding an indicator also changes the intercept
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: A categorical predictor without an intercept: "The fitted values and the other coefficients stay the same"
- claim: The page says that when a two-level indicator is recoded the other coefficients stay the same and only the indicator's coefficient changes sign.
- evidence: The intercept changes too. ISLR (7th printing) printed p.84, PDF p.99, sha256:dd6997f961a132293e79cdf1b4969be666dcd4a1660fc5716691b46e29e118f9: recoding which gender is 1 changes the estimates of beta_0 and beta_1 from 509.80 and 19.73 to 529.53 and -19.73. The page's own example moves the intercept from 3 to 8. The statement holds for the slopes of the other predictors.
- source_rank: 2
- proposed_action: Say that the intercept changes to the new base level's, the coefficients of the other predictors stay the same, and the indicator's coefficient changes sign.
- applied: false
- fingerprint: 7b1801af7dce

## [F-002] Dropping the intercept can leave the RSS unchanged
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: Residuals and R-squared without an intercept: "Dropping the intercept always raises the RSS"
- claim: The page says dropping the intercept always raises the RSS.
- evidence: Least squares picks the intercept and slope that minimize the RSS (ISLR, 7th printing, printed p.62, PDF p.77, sha256:dd6997f961a132293e79cdf1b4969be666dcd4a1660fc5716691b46e29e118f9), so forcing the intercept to 0 can never lower it. It leaves the RSS unchanged when the fitted intercept is exactly 0: for the points (1, 1), (2, 2), (3, 3) both models have RSS 0.
- source_rank: 2
- proposed_action: Change 'always raises' to 'can never lower'.
- applied: false
- fingerprint: 05af7bf47a51

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. All three examples recomputed in python before reading the answers: slope 0.70, residuals 3, 1, -2, 1.5, -1, variance 4.3125, standard error 0.0280, interval (0.622, 0.778); slope 4.878, RSS 24.93 and 23.60, intercept t 0.41, R^2 0.974, 0.999 and 0.973, residual standard errors 2.50 and 2.80; indicator coefficients 3 and 5, 8 and -5, 3 and 8. Every formula, the centring statement, the R^2 definition and the indicator section checked. Links resolve.
- sources_checked: Larsen, Generalized Linear Models, CAS Study Note (rev. 6/29/2016), 'Regression Through the Origin', PDF p.1: intercept zero or left out; dropped when not significantly different from zero; implies a zero response at zero predictors, which may not be sensible, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; Paul, D., 'Regression through the origin', Statistics LibreTexts (UC Davis), last modified 17 Aug 2020, model and error assumptions, slope estimate, unbiasedness, Var = sigma^2 / sum X^2, MSE on n-1 d.f., confidence interval, total sum of squares about zero (HTML as fetched; the page embeds per-request tokens), sha256:716651db28f609ebe8174fe9dd6c05472e60a8955b4dea2bc526a40d8e0f216d — https://stats.libretexts.org/Bookshelves/Computing_and_Modeling/Supplemental_Modules_(Computing_and_Modeling)/Regression_Analysis/Simple_linear_regression/Regression_through_the_origin; Nau, R. (Duke University), 'Additional notes on regression analysis', 'To include or not to include the CONSTANT?': a constant makes the residuals' mean exactly zero; when to use regression through the origin; a full set of indicators adds up to the constant; R-squared not comparable with and without a constant, the standard error of the regression is, sha256:f52f8a8535b47b13d0ffa93b86aae09d9893a30c131044aeeb5248f2cfb50df9 — https://people.duke.edu/~rnau/regnotes.htm; R documentation, stats::summary.lm, Value 'r.squared': measured about the mean with an intercept and about zero otherwise, sha256:9a339f5157ef68684c88fbe4d626bdd9237479f284cb8a6da3697e1528c5bdfa — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/summary.lm.html; UCLA OARC, FAQ 'Why are R2 and F so large for models without a constant?', total sum of squares changes when the constant is dropped; the residual sum of squares rises, sha256:915df152e73b1d018b5ce7d3f58e5e043d0e49fc2d5524154bd46fa057b097db — https://stats.oarc.ucla.edu/other/mult-pkg/faq/general/faq-why-are-r2-and-f-so-large-for-models-without-a-constant/; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 1st ed., 7th printing (authors' free copy; the syllabus lists the 2nd ed.), printed p.62 (PDF p.77) eq. (3.4), least squares slope in centred x and y; printed pp.84-85 (PDF pp.99-100), recoding a two-level indicator, sha256:dd6997f961a132293e79cdf1b4969be666dcd4a1660fc5716691b46e29e118f9 — https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 §2.8, PDF p.43 (the dummies for every level add up to the constant) and p.47 (drop the constant and each group has its own intercept), sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; CAS Exam MAS-I Tables (version 01/15/2018), t table, PDF p.16: two-sided 0.05, 4 d.f. = 2.776, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: Two open findings: F-001 (minor), recoding an indicator also changes the intercept; F-002 (nit), 'always raises the RSS' should allow for no change. Formulas and examples are right. The trap about data far from zero follows from Larsen's caution and Nau's note that a constant gives the best fit to data that may only be locally linear. Eisenhauer (2003), cited in October from a third-party repost, is no longer cited; Nau, UCLA and R replace it. Medium: most formulas rest on rank-3 sources.
