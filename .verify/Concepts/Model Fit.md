---
target: Concepts/Model Fit.md
created: 2026-10-04
---

## [F-001] Deviance-residual normality stated without the discrete-response condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: bullet 2 (deviance residual) and 'Diagnostic plots (MAS-I)' QQ-plot sub-bullet
- claim: 'If the assumed distribution is right, deviance residuals are roughly normal with constant variance.' and 'A QQ Plot of deviance residuals should be close to a straight line'.
- evidence: Goldburd et al., GLMs for Insurance Rating, 2nd ed., §6.3.1 pp.67-69 (PDF 77-79) gives the normal/constant-variance expectation and then the condition the page omits: 'For discrete distributions (such as Poisson or negative binomial) or distributions that otherwise have a point mass (such as Tweedie, which has a point mass at zero), the deviance residuals will likely not follow a normal distribution ... the large numbers of records having the same target values cause the residuals to be clustered together in tight groups. This makes deviance residuals less useful for assessing the appropriateness of such distributions.' It points to randomized quantile residuals or binned working residuals (§6.3.2) instead, and notes highly aggregated count data behave more continuously. The page's own first example is a Poisson frequency GLM on individual policies - the case where a correct model still gives a non-normal, banded QQ plot. Concepts/Model Diagnostics.md carries the caveat ('Residuals from a count or binary response fall in bands'). sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 2
- proposed_action: Add Goldburd's condition to both statements: the normality/straight-QQ expectation is for continuous responses (or highly aggregated counts); for Poisson, negative binomial or Tweedie records read binned working residuals or randomized quantile residuals instead.
- applied: false
- fingerprint: e0abda06807f

## [F-002] Added-variable plots said to expose functional form
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: 'Diagnostic plots (MAS-I)', added-variable sub-bullet
- claim: 'Added variable plots show one predictor's effect net of the others, exposing its functional form and any influential points.'
- evidence: Stata Base Reference Manual, [R] regress postestimation diagnostic plots, avplot Remarks p.5: 'The y and x coordinates of the added-variable plot cannot be used to identify functional form, or, at least, not well (see Mallows [1986]). In the construction of the added-variable plot, the relationship between y and x is forced to be linear.' (sha256:2b6a9b898c73d0657d3ce7fbf18a7a23c507d01ad9c1d0543cf7689dc6aa734f — https://www.stata.com/manuals/rregresspostestimationdiagnosticplots.pdf). Wikipedia 'Partial regression plot', citing Velleman & Welsch (1981): AV plots are mostly used for leverage and influence; 'the x-axis is not X_i. This limits its usefulness in determining the need for a transformation (which is the primary purpose of the partial residual plot)' (sha256:8ecce810efb2f345c2582914e56ad6e8bd2d40dec1e403dd541a5481bc48011a — https://en.wikipedia.org/wiki/Partial_regression_plot). The influential-points half is right (Weisberg ALR 4e §9.5.4 pp.224-225).
- source_rank: 3
- proposed_action: Drop 'exposing its functional form' or qualify it: AV plots show the adjusted coefficient and influential points; curvature may hint at non-linearity, but partial residual (component+residual) plots or binned residuals against the predictor are the tools for choosing a form.
- applied: false
- fingerprint: 267ac92a4d05

## [F-003] By-level actual-vs-predicted on holdout attributed to the GLM monograph
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: 'Rating-plan fit (Exam 8)' bullet, first sentence
- claim: 'The GLM monograph tests fit where a rating plan needs it: actual against predicted on holdout data, by quantile of prediction and by level of each rating variable.'
- evidence: Goldburd et al. 2nd ed. §7.1 pp.75-76 (PDF 85-86) plots actual vs predicted on holdout data, grouped into percentiles sorted by the prediction; §7.2.1 p.77 builds quantile plots. Neither, nor anything else in Ch.7, compares actual with predicted on holdout by level of each rating variable; text search of the monograph for 'by level', 'each level' and 'actual vs/versus predicted' returns only §2.4 coding passages, §2.10 and §7.1-7.2. The nearest is §6.3.2 pp.71-72 (PDF 81-82), binned working residuals plotted over a predictor's value - a residual analysis on the modelling data, not a holdout comparison. The quantile half and the Cook's distance / CV / bootstrap sentence are confirmed (§6.4 p.74). sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 2
- proposed_action: Drop 'and by level of each rating variable' from what the monograph is said to do, or attribute by-level checking to §6.3.2's residual plots over a predictor.
- applied: false
- fingerprint: 11a4a5e076b4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: D* = 2(ll_sat - ll_model) named scaled deviance = Goldburd eq.15-16 p.63 (Dobson calls this the deviance - Goldburd fn.12; notation difference, not an error); saturated D* = 0, null model the other end, maximizing likelihood = minimizing deviance (§6.1.2); deviance residual = signed sqrt of the record's contribution (§6.3.1); adding a predictor always reduces deviance, F-test for nested models, AIC/BIC as penalties (§6.2, ISLR §3.2.2 F-test); holdout AvE (§7.1). MAS-I diagnostics: residuals vs fitted trend = mean misspecified, funnel = variance (ISLR §3.3.3; Goldburd §6.3.1-6.3.2); QQ of deviance residuals, right tail above line = more skewed than gamma -> inverse Gaussian (Goldburd §6.3.1 Figs 16-17, the page's second example); marginal model plot = car::mmps; AV plot influence (ALR §9.5.4) but not functional form (F-002). Exam 8 bullet vs Goldburd §6.4, §7.1-7.2 (F-003). Examples recomputed before comparing: Delta D = 528 vs chi2(0.95,11) = 19.675, 528/9,840 = 5.37%; A/P ratios 1.030, 0.980, 0.980, 1.150, total 4,048/4,000 = 1.012 - all agree. Links: every [[link]] resolves exactly, including Resources/Books/Generalized Linear Models for Insurance Rating (Goldburd et al. - 2020).md (the page exists; the reported missing-page issue did not reproduce, so nothing was unlinked). No figure embed.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5): §2.4.1 logging continuous variables pp.11-12 (PDF 21-22); §2.4.3 base level p.15; §6.1.2 scaled deviance D* = 2(ll_sat - ll_model) p.63 (PDF 73); §6.2 F-test, AIC, BIC pp.64-67; §6.3.1 deviance residuals, q-q plot, discrete-distribution caveat pp.67-69 (PDF 77-79); §6.3.2 binned working residuals pp.70-73; §6.4 Cook's distance, CV, bootstrap p.74; §7.1 actual vs predicted on holdout pp.75-76; §7.2.1 quantile plots p.77, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain C tasks 4 and 8 (p.5), 'Parameter and Diagnostic Tables' (p.7), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy), §3.3.3 'Potential Problems' pp.92-102 (PDF pp.102-112): residual plots, U-shape = non-linearity (Fig 3.9); correlated errors and tracking vs time (Fig 3.10); funnel = heteroscedasticity, log Y remedy (Fig 3.11); outliers, studentized residuals beyond ±3 (Fig 3.12); leverage statistic, average (p+1)/n (eq 3.37, Fig 3.13); VIF, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Fox & Weisberg, R package 'car' 3.1-5 reference manual (2026): mmps 'Marginal Model Plotting' pp.89-91 (response vs a linear combination u of the regressors, with a smooth of the data and a smooth of the fitted values on u; drawn versus each term and versus the fitted values/linear predictor; GLM smoother is a GAM with the model's family and link); avPlots 'Added-Variable Plots' pp.11-14 (examples contrast 'marginal plot, ignoring other predictors' with 'AV plot, adjusting for others'); crPlots 'Component+Residual (Partial Residual) Plots' p.39, sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf; StataCorp, Stata Base Reference Manual (release 19), [R] regress postestimation diagnostic plots, avplot Remarks pp.4-6: added-variable (partial-regression) plot; its regression has the same coefficient as the full model; 'cannot be used to identify functional form, or, at least, not well (see Mallows [1986]). In the construction of the added-variable plot, the relationship between y and x is forced to be linear.', sha256:2b6a9b898c73d0657d3ce7fbf18a7a23c507d01ad9c1d0543cf7689dc6aa734f — https://www.stata.com/manuals/rregresspostestimationdiagnosticplots.pdf; Wikipedia, 'Partial regression plot' (wikitext retrieved 2026-10-04), citing Velleman & Welsch (1981): construction from two sets of residuals; LS fit has intercept 0 and slope beta_i; its residuals equal the full model's; used mostly to identify high-leverage and influential points; 'the x-axis is not X_i. This limits its usefulness in determining the need for a transformation (which is the primary purpose of the partial residual plot)', sha256:8ecce810efb2f345c2582914e56ad6e8bd2d40dec1e403dd541a5481bc48011a — https://en.wikipedia.org/wiki/Partial_regression_plot; Weisberg, Applied Linear Regression, 4th ed. (Wiley 2014), Ch.9 'Regression Diagnostics' (course copy): intro p.204; §9.1.5 residual-plot shapes (megaphone = nonconstant variance, curvature = wrong mean function) pp.209-210; §9.5.1-9.5.3 Cook's distance D_i = (r_i^2/p')h_ii/(1-h_ii), the distance between Y-hat and Y-hat(i), D_i near 1 as calibration pp.220-221; §9.5.4 added-variable plots and influence pp.224-225; §9.6 normal probability plots pp.225-226, sha256:7ecdc82a05367d2107915fe0535c8cbf65a9f47d95ee80b8816e0c5903d507af — https://www2.stat.duke.edu/courses/Fall21/sta521.001/papers/Applied_Linear_Regression_CHAPTER_9_Regression_Diagnostics.pdf
- note: Open: F-001 major (deviance-residual normality needs the discrete-response condition, Goldburd §6.3.1), F-002 minor (AV plots and functional form), F-003 minor (by-level holdout AvE attribution). Medium: Goldburd is a syllabus reading for Exam 8 (which links this page, A3) but not for MAS-I; the MAS-I plot claims rest partly on rank-3 references. Linked by MAS-I C8 and Exam 8 A3; the two senses are kept in separate bullets and do not conflict.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Bullet 2 now gives the condition: deviance residuals are roughly normal with constant variance for a continuous response; for a discrete distribution (Poisson, negative binomial) or one with a point mass (Tweedie at zero) records with the same target value cluster the residuals in tight groups, so they will likely not look normal even when the model is right - use binned working residuals or randomized quantile residuals instead; highly aggregated count data behave more like a continuous response. The QQ-plot sub-bullet now reads 'deviance residuals from a continuous response'. Support: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5; rank 3 for MAS-I), §6.3.1 pp.68-69 (PDF 78-79), 'Discrete Distributions' paragraph and the aggregated-data paragraph, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Added-variable sub-bullet no longer says the plot exposes the predictor's functional form: it now reads 'exposing any influential points. They are a weak guide to the predictor's functional form, since the plot forces the relationship to be linear; a partial residual plot is the tool for that.' Support: StataCorp, Stata Base Reference Manual (release 19), [R] regress postestimation diagnostic plots, avplot Remarks p.5 (PDF p.5): an AV plot's regression has the same coefficient and SE as the full model; its coordinates 'cannot be used to identify functional form, or, at least, not well'; 'the relationship between y and x is forced to be linear', sha256:2b6a9b898c73d0657d3ce7fbf18a7a23c507d01ad9c1d0543cf7689dc6aa734f — https://www.stata.com/manuals/rregresspostestimationdiagnosticplots.pdf; Wikipedia, 'Partial regression plot' (citing Velleman & Welsch 1981), Properties 1-4 and the comparison with partial residual plots: LS fit has intercept 0 and slope beta_i; its residuals equal the full model's; mostly used for leverage and influential points; 'the x-axis is not X_i. This limits its usefulness in determining the need for a transformation (which is the primary purpose of the partial residual plot)', sha256:8ecce810efb2f345c2582914e56ad6e8bd2d40dec1e403dd541a5481bc48011a — https://en.wikipedia.org/wiki/Partial_regression_plot; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5; rank 3 for MAS-I), §5.4.1 p.48 'Detecting Non-Linearity with Partial Residual Plots' (PDF 58), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-003
- status: resolved
- note: 'Rating-plan fit (Exam 8)' bullet: 'and by level of each rating variable' deleted; it now says the monograph tests actual against predicted on holdout data, grouped into quantiles of the prediction (the [[Rating Variable]] link went with the deleted phrase). Support: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5; rank 3 for MAS-I), §7.1 pp.75-76 (PDF 85-86: plot of actual vs predicted, created on holdout data, data sorted by the prediction and grouped into percentiles), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001 (deviance-residual normality now limited to continuous responses, with Goldburd §6.3.1's discrete/point-mass caveat and alternatives), F-002 (AV plots: influential points, weak guide to functional form, partial residual plot for the form - Stata avplot p.5, Wikipedia/Velleman & Welsch, Goldburd §5.4.1) and F-003 (holdout actual vs predicted grouped into quantiles of the prediction - Goldburd §7.1). Every edit re-read against the source passage this session. Rest of the page re-read: D* definition, saturated/null bounds, fit vs predictive power, residual-plot readings, marginal model plots, Exam 8 bullet (§6.4, §7.1-7.2). Examples recomputed in Python: Delta D = 528 vs chi2(0.95,11) = 19.675, 528/9,840 = 5.37%; A/P ratios 1.03, 0.98, 0.98, 1.15, total 4,048/4,000 = 1.012. All 13 links resolve; no figure embed.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5; rank 3 for MAS-I), §6.1.2 eqs.15-16 p.63 (PDF 73: scaled deviance, saturated and null models); §6.2 pp.64-67 (F-test, AIC, BIC); §6.3.1 pp.67-69 (PDF 77-79: deviance residuals normal with constant variance; discrete-distribution caveat, randomized quantile and binned working residuals, aggregated data; q-q plot, right tail above the line = more skewed than gamma, inverse Gaussian); §5.4.1 p.48 (partial residual plots for non-linearity); §6.4 p.74 (Cook's distance, CV, bootstrap); §7.1 pp.75-76 (PDF 85-86: actual vs predicted on holdout, sorted by prediction and grouped into percentiles); §7.2.1 p.77 (quantile plots), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain C tasks 4 and 8 (p.5), 'Parameter and Diagnostic Tables' (PDF p.7: tables/plots 'of the type shown in the texts'; a language 'such as R'; 'candidates will not be asked to write or interpret R code'), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 pp.92-99 (residuals vs fitted: U-shape = non-linearity, funnel = heteroscedasticity), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Fox & Weisberg, R package 'car' 3.1-5 reference manual (2026), mmps pp.89-91 (smooth of the data vs smooth of the fitted values, drawn versus each term and versus the fitted values), sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf; StataCorp, Stata Base Reference Manual (release 19), [R] regress postestimation diagnostic plots, avplot Remarks p.5 (PDF p.5): an AV plot's regression has the same coefficient and SE as the full model; its coordinates 'cannot be used to identify functional form, or, at least, not well'; 'the relationship between y and x is forced to be linear', sha256:2b6a9b898c73d0657d3ce7fbf18a7a23c507d01ad9c1d0543cf7689dc6aa734f — https://www.stata.com/manuals/rregresspostestimationdiagnosticplots.pdf; Wikipedia, 'Partial regression plot' (citing Velleman & Welsch 1981), Properties 1-4 and the comparison with partial residual plots: LS fit has intercept 0 and slope beta_i; its residuals equal the full model's; mostly used for leverage and influential points; 'the x-axis is not X_i. This limits its usefulness in determining the need for a transformation (which is the primary purpose of the partial residual plot)', sha256:8ecce810efb2f345c2582914e56ad6e8bd2d40dec1e403dd541a5481bc48011a — https://en.wikipedia.org/wiki/Partial_regression_plot; Weisberg, Applied Linear Regression, 4th ed. (Wiley 2014), Ch.9 'Regression Diagnostics' (course copy), §9.5.4 p.224 (AV plots and influence), sha256:7ecdc82a05367d2107915fe0535c8cbf65a9f47d95ee80b8816e0c5903d507af — https://www2.stat.duke.edu/courses/Fall21/sta521.001/papers/Applied_Linear_Regression_CHAPTER_9_Regression_Diagnostics.pdf
- note: No open findings. Medium: Goldburd is the Exam 8 reading (rank 2 there) but rank 3 for MAS-I, and the MAS-I plot claims rest partly on rank-3 references (Stata, car, Wikipedia).

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:23Z/2047
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: delta check of the link-only edit in c7887a25 against the target page and the cited reading; rest of the page unchanged since its prior pass
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5; rank 3 for MAS-I), §6.1.2 eqs.15-16 p.63 (PDF 73: scaled deviance, saturated and null models); §6.2 pp.64-67 (F-test, AIC, BIC); §6.3.1 pp.67-69 (PDF 77-79: deviance residuals normal with constant variance; discrete-distribution caveat, randomized quantile and binned working residuals, aggregated data; q-q plot, right tail above the line = more skewed than gamma, inverse Gaussian); §5.4.1 p.48 (partial residual plots for non-linearity); §6.4 p.74 (Cook's distance, CV, bootstrap); §7.1 pp.75-76 (PDF 85-86: actual vs predicted on holdout, sorted by prediction and grouped into percentiles); §7.2.1 p.77 (quantile plots), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain C tasks 4 and 8 (p.5), 'Parameter and Diagnostic Tables' (PDF p.7: tables/plots 'of the type shown in the texts'; a language 'such as R'; 'candidates will not be asked to write or interpret R code'), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 pp.92-99 (residuals vs fitted: U-shape = non-linearity, funnel = heteroscedasticity), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Fox & Weisberg, R package 'car' 3.1-5 reference manual (2026), mmps pp.89-91 (smooth of the data vs smooth of the fitted values, drawn versus each term and versus the fitted values), sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf; StataCorp, Stata Base Reference Manual (release 19), [R] regress postestimation diagnostic plots, avplot Remarks p.5 (PDF p.5): an AV plot's regression has the same coefficient and SE as the full model; its coordinates 'cannot be used to identify functional form, or, at least, not well'; 'the relationship between y and x is forced to be linear', sha256:2b6a9b898c73d0657d3ce7fbf18a7a23c507d01ad9c1d0543cf7689dc6aa734f — https://www.stata.com/manuals/rregresspostestimationdiagnosticplots.pdf; Wikipedia, 'Partial regression plot' (citing Velleman & Welsch 1981), Properties 1-4 and the comparison with partial residual plots: LS fit has intercept 0 and slope beta_i; its residuals equal the full model's; mostly used for leverage and influential points; 'the x-axis is not X_i. This limits its usefulness in determining the need for a transformation (which is the primary purpose of the partial residual plot)', sha256:8ecce810efb2f345c2582914e56ad6e8bd2d40dec1e403dd541a5481bc48011a — https://en.wikipedia.org/wiki/Partial_regression_plot; Weisberg, Applied Linear Regression, 4th ed. (Wiley 2014), Ch.9 'Regression Diagnostics' (course copy), §9.5.4 p.224 (AV plots and influence), sha256:7ecdc82a05367d2107915fe0535c8cbf65a9f47d95ee80b8816e0c5903d507af — https://www2.stat.duke.edu/courses/Fall21/sta521.001/papers/Applied_Linear_Regression_CHAPTER_9_Regression_Diagnostics.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.3 p.38 (PDF 48: every polynomial term adds a model degree of freedom); §5.4.3 p.51 (PDF 61: each polynomial term a separate predictor with its own coefficient), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Delta pass for one sentence: 'Each power of a [[Polynomial Regression|polynomial]] term counts as one more predictor, and one more parameter.' Goldburd §5.4.3 p.51: each polynomial term is a separate predictor with its own coefficient; §4.3 p.38: every polynomial term adds a model degree of freedom. The sentence sits after 'Adding any predictor lowers deviance. In-sample measures therefore...' without splitting it, so the 2016-q7:r5 and 2018-q6:r6 quotes still match. Rest unchanged.

## [F-004] Deviance residuals said to follow the assumed distribution
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: section 'Diagnostic plots of fit', item 3 (QQ plot)
- claim: The deviance residuals of a correct model follow the assumed distribution, so their QQ plot should track the reference line with only small random departures.
- evidence: Goldburd et al., §6.3.1 pp.67-69 (PDF pp.77-79): the deviance residual is adjusted for the shape of the assumed distribution, 'such that its distribution will be approximately normal if the assumed GLM distribution is correct', and the q-q plot compares it with normal quantiles. For a correct Gamma model the residuals are close to normal, not Gamma. The same section says that for discrete distributions such as the Poisson, or the Tweedie with its point mass at zero, the residuals will likely not be normal even so. Anderson et al., Practitioner's Guide, §2.52-2.54 and §2.60 (PDF pp.54-56) agrees. The condition for discrete responses was added in October (F-001) and is missing from the rewritten page, whose own examples are Poisson models. sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757, https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 3
- proposed_action: Say that the deviance residuals of a correct model are approximately normal when the response is continuous, and that residuals of a Poisson, negative binomial or Tweedie model on individual records are not, so binned working residuals or randomized quantile residuals are read instead.
- applied: false
- fingerprint: 1f353e80c6cb

## [F-005] Lowest deviance does not always go to the model with the most parameters
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: trap 'Choosing the model with the lowest deviance'
- claim: The deviance never rises when a parameter is added, so the model with the most parameters always has the lowest deviance.
- evidence: Goldburd et al., §6.2.1-6.2.2 pp.64-66 (PDF pp.74-76): adding predictors to a model always reduces its deviance, which compares nested models. For models that are not nested, the text says only that choosing by deviance 'gives an unfair advantage to the model with more parameters'. A model with five irrelevant predictors can have a higher deviance than a model with one strong predictor. sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757, https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 3
- proposed_action: Limit the sentence to nested models: 'so among nested models the largest always has the lowest deviance'.
- applied: false
- fingerprint: e0ea86eaea3b

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: low
- checks_run: Full pass on the rewritten page. Examples recomputed first: 2(1,480 − 1,350) = 260; 9,840 − 9,312 = 528 against χ²(0.05, 11) = 19.675, 528/9,840 = 5.4%; ratios 1.03, 0.98, 0.98, 1.15 and 4,048/4,000 = 1.012. All agree. Links resolve, including the heading link.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §6.1.1-6.1.2 pp.62-63 (PDF 72-73: null and saturated models, scaled deviance eqs.15-16, unscaled = scaled × φ), §6.2 pp.64-67 (PDF 74-77: nested models, AIC, BIC), §6.3.1 pp.67-69 (PDF 77-79), §6.3.2 pp.70-72 (fanning and trends), §6.4 pp.73-74 (PDF 83-84: model stability, Cook's distance, cross validation, bootstrap), §7.1-7.2.1 pp.75-77 (PDF 85-87: actual and predicted on holdout data, by quantile), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Anderson et al., A Practitioner's Guide to Generalized Linear Models, 3rd ed. (CAS, 2007), §2.50-2.60 PDF pp.54-56 (deviance residuals; near normal for continuous distributions; plot against fitted values), sha256:8f5cbbe67c02bdb125b9a0ccf98b54bc3d389787cee2bb7d3c0cc0786c0c34db — https://www.casact.org/sites/default/files/database/dpp_dpp04_04dpp1.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 PDF pp.103-107 (residuals against fitted values: trend and funnel), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Fox & Weisberg, R package 'car' 3.1-5 reference manual, mmps, pp.89-92 (smooth of the data and smooth of the fitted values), sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 3, 7 and 8 (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One major and one minor finding open: the QQ plot sentence gives the wrong distribution for deviance residuals and has lost its condition for count data, and the trap overstates the deviance rule. Low confidence until the major one is settled. Notation: the page follows Monograph 5, where the scaled deviance is 2(l_sat − l_model); Monograph 5 note 12 says that Dobson & Barnett, the MAS-I reading, calls that quantity the deviance. The added variable plot lines are gone from the page, so Stata, Wikipedia and Weisberg are no longer cited.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-004
- status: resolved
- note: Fixed on the page. It now says the deviance residuals of a correct model are approximately normal when the response is continuous, and gives the exception for discrete and point-mass distributions. Goldburd et al., §6.3.1 pp.67-69 (PDF pp.77-79), says the same. 'When the response is continuous' is a fair reading: Goldburd states the normal expectation and then excepts Poisson, negative binomial and Tweedie, and Anderson et al., §2.52 and §2.54 (PDF pp.54-55), makes the same split between continuous and discrete distributions. Both alternatives named on the page are the two Goldburd offers on p.69.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-005
- status: resolved
- note: Fixed on the page. The trap is now limited to nested models, as in Goldburd et al., §6.2.1 pp.64-65 (PDF pp.74-75): adding predictors to a model always reduces its deviance.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Check of the edits made since the full pass earlier today: the QQ plot item and the last trap. Each changed sentence read against Goldburd et al. §6.2.1-6.2.2 and §6.3.1, and Anderson et al. §2.50-2.55. No number changed. The unchanged text was checked in the earlier pass.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §6.1.1-6.1.2 pp.62-63 (PDF 72-73: null and saturated models, scaled deviance eqs.15-16, unscaled = scaled × φ), §6.2 pp.64-67 (PDF 74-77: nested models, deviance falls as predictors are added, AIC, BIC), §6.3.1 pp.67-69 (PDF 77-79: deviance residuals near normal, the exception for discrete and point-mass distributions, randomized quantile and binned working residuals), §6.3.2 pp.70-72 (fanning and trends), §6.4 pp.73-74 (PDF 83-84: model stability, Cook's distance, cross validation, bootstrap), §7.1-7.2.1 pp.75-77 (PDF 85-87: actual and predicted on holdout data, by quantile), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Anderson et al., A Practitioner's Guide to Generalized Linear Models, 3rd ed. (CAS, 2007), §2.50-2.60 PDF pp.54-56 (deviance residuals; tested for normality for continuous distributions, §2.52; not normal for discrete ones, §2.54; plot against fitted values), sha256:8f5cbbe67c02bdb125b9a0ccf98b54bc3d389787cee2bb7d3c0cc0786c0c34db — https://www.casact.org/sites/default/files/database/dpp_dpp04_04dpp1.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 PDF pp.103-107 (residuals against fitted values: trend and funnel), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Fox & Weisberg, R package 'car' 3.1-5 reference manual, mmps, pp.89-92 (smooth of the data and smooth of the fitted values), sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 3, 7 and 8 (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Both open findings are closed and none is open. Medium: the residual and deviance rules come from the two CAS GLM papers, not from Dobson & Barnett, the MAS-I reading, which was not read. The other sources are carried over from the full pass earlier today.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the quotient is now named as the ratio; only a label was added. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating (CAS Monograph 5), actual versus predicted, PDF p.85, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: The claims that did not change stand on the earlier passes in this log.
