---
target: Concepts/AIC.md
created: 2026-10-04
---

## [F-001] Worked example counts predictors, not parameters
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: example 'Selecting Between Two GLMs Using AIC' (lines 29-33)
- claim: A Poisson GLM with 3 predictors has AIC_1 = -2(-120) + 2(3) = 246; one with 1 predictor has AIC_2 = -2(-124) + 2(1) = 250.
- evidence: The page defines p as 'the number of parameters'. A Poisson GLM with 3 predictors and an intercept has 4 parameters, one with 1 predictor has 2, so by the page's own formula AIC_1 = 240 + 8 = 248 and AIC_2 = 248 + 4 = 252 (recomputed); 246/250 count predictors only. CAS counts the intercept: Exam MAS-I Fall 2018 Q39 (official paper PDF p.43, key B on PDF p.50, sha256:47ced888a314db1a5e29e28c0a52f989966b21a079b1c08634b73dc90e844296 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-18.pdf) tabulates '# of Non Intercept Parameters' separately and lists 'I' among each model's 'Parameters'; recomputing that question with AIC = -2*loglik + 2*(parameters incl. intercept) reproduces key B (0.20). CAS Monograph 5 §6.2.2 (PDF p.76, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf): AIC = -2 x log-likelihood + 2p, 'p is the number of parameters in the model'. The ranking and the 4-point difference are unchanged, so the conclusion stands; the absolute values are off by 2.
- source_rank: 1
- proposed_action: State that the models have 3 and 1 parameters, or keep '3 predictors' / '1 predictor' and recompute with 4 and 2 parameters (AIC 248 vs 252). Not applied: two valid fixes, the author should choose.
- applied: false
- fingerprint: 67158d4ecb96

## [F-002] Missing condition: AIC compares only models fitted to the same data and response
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: body, bullet 'AIC does not require models to be nested' (line 21)
- claim: AIC does not require models to be nested, unlike likelihood ratio tests - with no condition on which models may be compared.
- evidence: R Core documentation 'AIC {stats}', Details (sha256:f55c97cef5d53ab762953509b4e5c4da1e8891b8263ce021ef04dcb27c81b8df — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html): 'When comparing models fitted by maximum likelihood to the same data, the smaller the AIC or BIC, the better the fit ... Examples of models not "fitted to the same data" are where the response is transformed ... and where contingency tables have been used to summarize data ... a comparison of a Poisson and gamma GLM being meaningless since one has a discrete response, the other continuous.' The non-nested half is right (CAS Monograph 5 §6.2.2, PDF p.76, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf: penalized measures compare non-nested models). With no condition stated, the bullet reads as licensing an AIC comparison of a regression on ln(severity) with a Gamma GLM on severity, or of models fitted to different rows.
- source_rank: 3
- proposed_action: Add the condition: the models must be fitted by maximum likelihood to the same observations of the same, untransformed response. Authoring - not applied.
- applied: false
- fingerprint: 8296dec7d5c4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: low
- checks_run: AIC = -2*l + 2p vs R doc, Monograph 5 eq (18), Ding eq (8); numeric check against STAT 504 SAS output: -2(-461.5881) + 2*2 = 927.1762 (matches), AICc = AIC + 2p(p+1)/(n-p-1) = 927.2468 (matches the page's AICc form with p = 2, n = 173); BIC comparison and n > 7 vs ISLR p.234; KL motivation vs Ding p.10 and Monograph 5; non-nested use vs Monograph 5 §6.2.2; same-data condition vs R doc (missing - F-002); rank-1 consistency: Fall 2019 Q32 recomputed (AIC 14.18/15.74/17.71, BIC 28.99/34.26/39.94 -> I only = A, CAS key A) and Fall 2018 Q39 recomputed (|AIC_A - AIC_B| = 0.20 -> B, CAS key B); example recomputed (F-001); links resolve; figure checked by SVG title/labels only
- sources_checked: R Core Team, R documentation 'AIC {stats}' (R-devel manual), Description and Details, sha256:f55c97cef5d53ab762953509b4e5c4da1e8891b8263ce021ef04dcb27c81b8df — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.2.2 Penalized Measures of Fit PDF pp.76-77, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), §II-A eqs (8)-(10) PDF pp.5-6, §II-E/§III PDF p.10, sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1; Penn State STAT 504, Lesson 9 'Poisson Regression', SAS output for the horseshoe-crab width model (Full Log Likelihood -461.5881, AIC 927.1762, AICC 927.2468, BIC 933.4828; n = 173, 2 parameters), sha256:f8021fab7a1c8cfeb2de7ebfe3b5d1977a32671dd3acefc9ade531369c5da506 — https://online.stat.psu.edu/stat504/Lesson09; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §6.1.3 Cp, AIC, BIC and adjusted R^2 (printed pp.232-235, PDF pp.240-243), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Fall 2018, Q39 — official exam paper (scan), PDF p.43; Final Answer Key PDF p.50 (B), sha256:47ced888a314db1a5e29e28c0a52f989966b21a079b1c08634b73dc90e844296 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-18.pdf; CAS Exam MAS-I Fall 2019, Q32 — official exam paper (scan), PDF p.36; Final Answer Key PDF p.50 (A), sha256:32e26dbc1bd463e053ea0f9116473551be6d1b2f35b6d3670a716ecb86a141bd — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-19.pdf
- note: Verified with LOW confidence: two major findings open (F-001 example's parameter count, F-002 missing same-data condition). Scaling: the page uses the likelihood form -2*l + 2p throughout and says so. ISLR §6.1.3 (the MAS-I reading) instead gives, for least squares, AIC = (1/n)(RSS + 2d*sigma-hat^2) up to constants (proportional to Cp), and STAT 462 uses n ln(SSE) - n ln n + 2(k+1); these rank the same models but are not on the same scale. Ding et al. print AICc as AIC + 2(d+1)(d+2)/(n-d-2), a parameter-counting convention (d excluding the error variance) that differs from the page's 2p(p+1)/(n-p-1); the STAT 504 SAS output matches the page's form.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Worked example kept at '3 predictors' / '1 predictor' and recomputed counting the intercept, as the page's own definition (p = number of parameters) requires: the stem now says each model has an intercept and is fitted to the same data, the answer states p1 = 4 and p2 = 2, and AIC_1 = -2(-120) + 2(4) = 248, AIC_2 = -2(-124) + 2(2) = 252 (recomputed in python; previously 246/250). Ranking and conclusion unchanged. Sources: CAS Monograph 5 §6.2.2 eq.18, PDF p.76 ('AIC = -2 x log-likelihood + 2p, where p is the number of parameters in the model'), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Fall 2018 Q39, PDF p.43 (the table lists 'I' among every model's Parameters and tabulates '# of Non Intercept Parameters' separately; recomputed with the intercept counted, |AIC_A - AIC_B| = |0 - 0.2| = 0.20 -> B, CAS key B on PDF p.50 - the question does not discriminate, since counting the intercept shifts every AIC by 2), sha256:47ced888a314db1a5e29e28c0a52f989966b21a079b1c08634b73dc90e844296 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-18.pdf; Penn State STAT 504 Lesson 9 SAS output counts the intercept (2 parameters for intercept + width: -2(-461.5881) + 2(2) = 927.1762), sha256:f8021fab7a1c8cfeb2de7ebfe3b5d1977a32671dd3acefc9ade531369c5da506.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Non-nested bullet now carries the condition: the models must be fitted by maximum likelihood to the same data - the same observations of the same, untransformed response; a model for ln Y cannot be compared with one for Y, and comparing a Poisson GLM with a Gamma GLM is meaningless since one response is discrete and the other continuous. The example stem now says the two GLMs are fitted to the same data. Source: R Core documentation 'AIC {stats}', Details ('When comparing models fitted by maximum likelihood to the same data, the smaller the AIC or BIC, the better the fit ... Examples of models not "fitted to the same data" are where the response is transformed ... a comparison of a Poisson and gamma GLM being meaningless since one has a discrete response, the other continuous'), sha256:f55c97cef5d53ab762953509b4e5c4da1e8891b8263ce021ef04dcb27c81b8df — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; non-nested use still per CAS Monograph 5 §6.2.2, PDF p.76.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: every edit re-read: same-data condition vs R AIC doc Details; parameter count incl. intercept vs Monograph 5 eq.18 and the F18 Q39 table; example recomputed in python (248, 252); AIC = -2l + 2p vs Monograph 5 eq.18 and Ding eq.(8); non-nested use vs Monograph 5 §6.2.2; KL motivation vs Ding p.10; AICc = AIC + 2p(p+1)/(n-p-1) checked numerically against STAT 504 (927.1762 + 12/170 = 927.2468, matches) - Ding prints the same correction with d+1 in place of p, d counting the coefficients only; ln(n) > 2 for n > 7 vs ISLR p.234; F18 Q39 recomputed (best subset picks I,1,5 AIC 0; forward picks I,2,5 AIC 0.2; difference 0.20 -> B = CAS key); links resolve; figure not re-checked (generated, out of scope)
- sources_checked: R Core Team, R documentation 'AIC {stats}' (R-devel manual, stats 4.6.0), Description and Details, sha256:f55c97cef5d53ab762953509b4e5c4da1e8891b8263ce021ef04dcb27c81b8df — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.2.2 Penalized Measures of Fit, eq.18, PDF pp.76-77, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), §II-A eqs (8) and AICc, PDF p.5; §III PDF p.10 (KL motivation), sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1; Penn State STAT 504, Lesson 9 'Poisson Regression', SAS output for the horseshoe-crab width model (Full Log Likelihood -461.5881, AIC 927.1762, AICC 927.2468, BIC 933.4828; deviance df 171, n = 173, 2 parameters), sha256:f8021fab7a1c8cfeb2de7ebfe3b5d1977a32671dd3acefc9ade531369c5da506 — https://online.stat.psu.edu/stat504/Lesson09; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §6.1.3 Cp, AIC, BIC and adjusted R^2, printed pp.232-234 (PDF pp.240-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Fall 2018, Q39 — official exam paper (scan), PDF p.43; Final Answer Key PDF p.50 (B), sha256:47ced888a314db1a5e29e28c0a52f989966b21a079b1c08634b73dc90e844296 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-18.pdf
- note: Resolve run: F-001 and F-002 fixed and closed. Medium: the definition, conditions and AICc rest on rank-3 references (R documentation, Monograph 5, Ding et al., STAT 504); ISLR (rank 2) gives AIC only in its least-squares sigma-hat^2 form, which ranks models the same way on a different scale.

## [F-003] Unsourced claim about re-estimating sigma^2 per candidate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 'Here σ̂² is an estimate…', sentence 4; least-squares example, last sentence
- claim: Re-estimating σ̂² from each candidate's own fit would change the scale of the criterion from model to model and break the comparison (and, in the example, would put the two numbers on different scales).
- evidence: ISLR §6.1.3 pp.233-234 (PDF 241-242) and footnote 4 say only that σ̂² is 'typically estimated using the full model containing all predictors' and that the formula 'requires an expression for σ², which we obtain using the full model'; they give no reason about scales, and no other source read this run states it. Deleted both sentences (transcription: the page now says what the source says).
- source_rank: 2
- proposed_action: Delete the two sentences.
- applied: true
- fingerprint: 0e60b8a9d70e

## [F-001/R2] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Both sentences deleted in this run.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: new least-squares AIC bullet, σ̂² bullet and example against ISLR §6.1.3; derivation -2ℓ = n log(2πσ²) + RSS/σ² with σ² fixed checked line by line (the d vs d+1 count shifts every model by 2σ²/n); example recomputed before reading it (246/50 = 4.92, 242/50 = 4.84; penalty difference 16 < RSS drop 20); rest re-read
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §6.1.3 eq (6.2) Cp with σ̂² from the full model, AIC display, footnote 4 (two least-squares formulas, log(RSS) form), pp.233-234 (PDF 241-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Delta pass after the SRM G8 writer's edits (commit 54b25be3b): every added passage read against the source at its locator; unchanged content was verified against the same source bytes in the prior pass in this log, re-read on the page for consistency with the new passages; wiki-links and figure embeds resolve. Checked by a different agent from the writer. ISLR p.234: 'AIC = (1/n)(RSS + 2dσ̂²)… omitted irrelevant constants… Cp and AIC are proportional'. F-001 (minor) fixed by deletion. The derivation sentence is the page's own working (ISLR: 'detailed derivations… outside the scope'); recomputation found it sound. Prior sources (R AIC docs, Goldburd et al., Ding et al., STAT 504, MAS-I F18 Q39) not re-read; the unchanged claims rest on the prior pass.

## [C-004] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- note: Correction to F-001/R2 (this run): it was addressed to the wrong finding. F-001 had already been resolved by F-001/R and is unaffected; the note 'Both sentences deleted in this run' belongs to F-003, which is resolved in the next entry.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- resolves: F-003
- status: resolved
- note: Both sentences deleted in this run (see F-003's evidence); the page now says only what ISLR §6.1.3 and footnote 4 say about σ̂².

## [C-005] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- note: Likewise, 'F-001 (minor) fixed by deletion' in the C-003 pass note of this run means F-003.

## [F-004] Deviance comparison omits the same-distribution condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: AIC in terms of the deviance, first sentence
- claim: For models fitted to the same data, -2l differs from the scaled deviance D* by the same constant, so models can be compared by D* + 2k.
- evidence: The constant is the saturated model's log-likelihood, which depends on the assumed distribution as well as the data. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.3, printed p.64 (PDF p.74), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf: 'For any comparisons of models that use deviance ... it is also necessary that the assumed distribution must be identical as well', because changing it 'would alter the value of the "perfect" log-likelihood'. For a Poisson and a negative binomial model of the same claim counts, the lowest D* + 2k need not be the lowest AIC. The formula is right for models that share a distribution.
- source_rank: 3
- proposed_action: Say that the models must be fitted to the same data and assume the same distribution (with the same dispersion parameter).
- applied: false
- fingerprint: da462bafcfe6

## [F-005] Bayesian formula is the WAIC in the reference text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: AIC for a Bayesian model, formula and definition of the penalty
- claim: The AIC of a Bayesian model is -2 times the log pointwise predictive density plus twice the effective number of parameters.
- evidence: Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted electronic edition), §7.2, PDF pp.182-184 (AIC from the maximum likelihood estimate; effective number of parameters; WAIC = -2 lppd + 2 p_WAIC), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — http://www.stat.columbia.edu/~gelman/book/BDA3.pdf: AIC is -2 log p(y | maximum likelihood estimate) + 2k, and conditions on a point estimate; -2 times the log pointwise predictive density plus twice the effective number of parameters is the WAIC. CAS Exam MAS-II Fall 2019 Q37 does call the measure AIC when it gives posterior likelihoods and effective parameters, and the page's method gives its key, A (model q -31.22, model r -29.79). The exam's wording and the text's differ in name only.
- source_rank: 3
- proposed_action: Keep the method and add that Bayesian texts call this measure the WAIC.
- applied: false
- fingerprint: 16129a098005

## [F-006] Bayesian models are no longer in the MAS-II outline
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: AIC for a Bayesian model, first sentence
- claim: In Exam MAS-II's Bayesian models, the deviance is -2 times the log pointwise predictive density.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), domains and tasks, PDF pp.2-3; readings p.4, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf: the four domains are credibility, linear mixed models, statistical learning and time series. 'Bayesian' appears only for Bayesian credibility, and posterior predictive likelihoods and information criteria for Bayesian models are in no task or reading. The method comes from older papers such as Fall 2019 Q37.
- source_rank: 1
- proposed_action: Say that the section covers questions on past MAS-II papers, or move it off the page.
- applied: false
- fingerprint: cc74615175b1

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: All examples recomputed before comparison: 248 and 252; k = 4 from AIC 250.4; 4.92 and 4.84; deviances 8.399 and 7.864, AICs 14.399 and 17.864. Definition, lowest preferred, non-nested and same-data conditions, intercept counted, Kullback-Leibler motivation, deviance form, least-squares form, Bayesian form (also run on Fall 2019 Q37: A). Links and figure resolve.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §6.1.3 eq (6.2), the AIC display and footnote 4, printed pp.233-234 (PDF pp.241-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.2-6.1.3 and §6.2.2 eq (18), printed pp.63-66 (PDF pp.73-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; R Core Team, R documentation 'AIC {stats}' (R-devel manual), Description and Details (AIC, BIC/SBC formulas; smaller is better; same data, response not transformed), sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), Kullback-Leibler motivation of AIC, PDF p.10, sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1; Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted electronic edition), §7.2, PDF pp.182-184 (AIC from the maximum likelihood estimate; effective number of parameters; WAIC = -2 lppd + 2 p_WAIC), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — http://www.stat.columbia.edu/~gelman/book/BDA3.pdf; CAS Exam MAS-II Fall 2019, Q37 — official exam booklet (scan) and final answer key, booklet p.38 (PDF p.42), key PDF p.48 (A), sha256:dd761e69d355bb8dbcebacdbd2d889a2355b283f98efc97460d39c5d069f8f65 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-19.pdf; CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), domains and tasks, PDF pp.2-3; readings p.4, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Formulas and all four examples hold. Three issues open: the deviance comparison needs the same assumed distribution (major), and the Bayesian section uses the exam's name for what the text calls WAIC and describes material no longer in the MAS-II outline (minor).

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-004
- status: resolved
- note: The page now requires the same data, the same distribution and the same dispersion parameter. CAS Monograph 5, §6.1.3, printed p.64 (PDF p.74), says the assumed distribution must be identical, and that 'changing any assumptions other than the coefficients would alter the value of the "perfect" log-likelihood'. The dispersion parameter is such an assumption, so the source supports that condition although it does not name it there. §6.1.2, printed p.63, agrees: only the unscaled deviance is independent of the dispersion parameter. Recomputed for responses 1, 2 and 4: -2 times the saturated log-likelihood is 5.514 for a normal with dispersion 1 and 7.593 with dispersion 2, and 7.841 for a gamma with dispersion 0.5 and 5.638 with 0.25.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-005
- status: resolved
- note: The page now gives the book's name for the measure. Bayesian Data Analysis, 3rd ed., §7.1 eq. (7.4) (PDF p.178) defines the log pointwise predictive density as the page does, and §7.2 (PDF p.184) gives WAIC = -2 lppd + 2 p_WAIC, with p_WAIC the effective number of parameters. That is the page's formula. The copy read is the authors' own: Gelman's page for the book links it as 'available for download for non-commercial purposes'. The new sentence about what the exam calls the measure is a separate issue, recorded next.

## [F-007] Past MAS-II papers also call the measure the WAIC
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: AIC for a Bayesian model, 'The exam calls this measure the AIC.'
- claim: The exam calls this measure the AIC.
- evidence: Only one question found does: Fall 2019 Q37. The same paper's Q31 plots in-sample and out-of-sample deviance 'as estimated by WAIC' and asks for the effective number of parameters. Fall 2018 Q22 tabulates WAIC beside the effective number of parameters (p_WAIC), and Fall 2018 Q24 asks for an observation's contribution to WAIC. A student could take WAIC for a name that only the book uses. Sources: CAS Exam MAS-II Fall 2019, Q37 and Q31 — official exam booklet (scan) and final answer key, booklet p.38 (PDF p.42) and p.32 (PDF p.36), key PDF p.48 (both A), sha256:dd761e69d355bb8dbcebacdbd2d889a2355b283f98efc97460d39c5d069f8f65 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-19.pdf; CAS Exam MAS-II Fall 2018, Q22 and Q24 — official exam booklet (scan), booklet pp.22 and 24 (PDF pp.26 and 28), sha256:0a81ba9f359acaf07d1101b20b0f8040e4a845e6e91e718c7ff965afa9c08ed0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-18.pdf
- source_rank: 1
- proposed_action: Name the question instead of the exam: 'Exam MAS-II Fall 2019 Q37 calls this measure the AIC. Other past questions and Gelman et al.'s Bayesian Data Analysis call it the WAIC.'
- applied: false
- fingerprint: 10e2cc236a9e

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-006
- status: resolved
- note: The sentence now refers to past Exam MAS-II papers, as proposed. The 2026 content outline (PDF pp.2-4) has no task or reading on information criteria for Bayesian models. Fall 2019 Q37 (booklet p.38) gives posterior likelihoods and effective parameters for two Bayesian models and asks for the deviance and AIC. The page's method gives deviances -39.22 and -39.79 and AICs -31.22 and -29.79, which match the key, A.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Every changed sentence read against its source: the conditions for comparing deviances (Monograph 5 §6.1.2-6.1.3 and §6.2.2), the past-paper wording (2026 outline; Fall 2019 Q37 page image), the name WAIC (Bayesian Data Analysis eq. 7.4 and §7.2; Fall 2018 Q22 and Q24 and Fall 2019 Q31 page images). Saturated log-likelihoods recomputed at two dispersions. Fall 2019 Q37 recomputed: A, matching the key. The Bayesian example recomputed: 8.399 and 7.864, 14.399 and 17.864.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §6.1.3 eq (6.2), the AIC display and footnote 4, printed pp.233-234 (PDF pp.241-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.2-6.1.3 and §6.2.2 eq (18), printed pp.63-66 (PDF pp.73-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; R Core Team, R documentation 'AIC {stats}' (R-devel manual), Description and Details (AIC, BIC/SBC formulas; smaller is better; same data, response not transformed), sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), Kullback-Leibler motivation of AIC, PDF p.10, sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1; Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted electronic edition), §7.2, PDF pp.182-184 (AIC from the maximum likelihood estimate; effective number of parameters; WAIC = -2 lppd + 2 p_WAIC), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — http://www.stat.columbia.edu/~gelman/book/BDA3.pdf; CAS Exam MAS-II Fall 2019, Q37 and Q31 — official exam booklet (scan) and final answer key, booklet p.38 (PDF p.42) and p.32 (PDF p.36), key PDF p.48 (both A), sha256:dd761e69d355bb8dbcebacdbd2d889a2355b283f98efc97460d39c5d069f8f65 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-19.pdf; CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), domains and tasks, PDF pp.2-3; readings p.4, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; CAS Exam MAS-II Fall 2018, Q22 and Q24 — official exam booklet (scan), booklet pp.22 and 24 (PDF pp.26 and 28), sha256:0a81ba9f359acaf07d1101b20b0f8040e4a845e6e91e718c7ff965afa9c08ed0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-18.pdf
- note: Check of the edits made after today's full pass, by a different agent from the writer. The three earlier issues are fixed. One minor issue is open: the page says the exam calls the Bayesian measure the AIC, but other past questions call it the WAIC. The unchanged text rests on the full pass earlier today. For it, the James et al., R documentation and Ding et al. citations are carried over and were not read again.

## [F-007/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-007
- status: resolved
- note: The page now names the one question that says AIC and says that other past questions use WAIC. Read on the page images: Fall 2019 Q37 (booklet p.38) asks for 'Deviance and AIC'. Fall 2019 Q31 (p.32) shows deviance 'as estimated by WAIC', Fall 2018 Q22 (p.22) tabulates WAIC with p_WAIC, and Fall 2018 Q24 (p.24) asks for 'the contribution to WAIC'. They mean the same measure: the page's formula gives 3.86 for Q24, which matches the key, D, and the key for Fall 2019 Q37, A. Bayesian Data Analysis, 3rd ed., §7.2 (PDF p.184): WAIC = -2 lppd + 2 p_WAIC.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Check of the two sentences changed since the last check today: what past papers and Bayesian Data Analysis call the measure. Page images read for MAS-II Fall 2019 Q31 and Q37 and Fall 2018 Q22 and Q24; Bayesian Data Analysis eq. 7.4 and §7.2 (PDF pp.178, 183-184). Recomputed and compared with the keys: Fall 2019 Q37, AIC -31.22 and -29.79 (A); Fall 2018 Q22, weight 0.415 (C); Fall 2018 Q24, 3.86 (D).
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §6.1.3 eq (6.2), the AIC display and footnote 4, printed pp.233-234 (PDF pp.241-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.2-6.1.3 and §6.2.2 eq (18), printed pp.63-66 (PDF pp.73-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; R Core Team, R documentation 'AIC {stats}' (R-devel manual), Description and Details (AIC, BIC/SBC formulas; smaller is better; same data, response not transformed), sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), Kullback-Leibler motivation of AIC, PDF p.10, sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1; Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted electronic edition), §7.2, PDF pp.182-184 (AIC from the maximum likelihood estimate; effective number of parameters; WAIC = -2 lppd + 2 p_WAIC), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — http://www.stat.columbia.edu/~gelman/book/BDA3.pdf; CAS Exam MAS-II Fall 2019, Q37 and Q31 — official exam booklet (scan) and final answer key, booklet p.38 (PDF p.42) and p.32 (PDF p.36), key PDF p.48 (both A), sha256:dd761e69d355bb8dbcebacdbd2d889a2355b283f98efc97460d39c5d069f8f65 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-19.pdf; CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), domains and tasks, PDF pp.2-3; readings p.4, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; CAS Exam MAS-II Fall 2018, Q22 and Q24 — official exam booklet (scan), booklet pp.22 and 24 (PDF pp.26 and 28), key PDF p.47 (C and D), sha256:0a81ba9f359acaf07d1101b20b0f8040e4a845e6e91e718c7ff965afa9c08ed0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-18.pdf
- note: No open issues. The rest of the page is the text checked earlier today, and its other sources are carried over. Medium: the definition and conditions rest on rank-3 references, and James et al. give the AIC only in its least-squares form.

## [C-009] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the relation to scaled deviance is now an equation with the saturated log-likelihood, which follows from the two definitions; recomputed on numbers. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: R manual, AIC, Description, sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating (CAS Monograph 5), eq. 18, PDF p.76, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: The claims that did not change stand on the earlier passes in this log.

## [C-010] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Full check. The least-squares formula now says 'up to constants, for ranking models, with the error variance from the full model': ISLR §6.1.3 omits 'irrelevant constants', and its footnote 4 takes the variance from the full model. Checked the definition, the same-data and non-nested conditions, the deviance form with its same-distribution condition (Monograph 5 §6.1.3), and the past-paper wording on the page images of MAS-II Fall 2019 Q31 and Q37 and Fall 2018 Q22 and Q24. Recomputed 248 and 252; k = 4; 4.92 and 4.84; 8.399, 7.864, 14.399 and 17.864.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §6.1.3 eq (6.2), the AIC display and footnote 4, printed pp.233-234 (PDF pp.241-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.1.2-6.1.3 and §6.2.2 eq (18), printed pp.63-66 (PDF pp.73-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; R Core Team, R documentation 'AIC {stats}' (R-devel manual), Description and Details (AIC, BIC/SBC formulas; smaller is better; same data, response not transformed), sha256:49fd6ee491507d23fd514b1279e99b56f6ced9e75e240a6e85f7dcc2ea9b86d6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/AIC.html; Ding, Tarokh & Yang, 'Model Selection Techniques - An Overview', IEEE Signal Processing Magazine 2018 (arXiv:1810.09583v1), Kullback-Leibler motivation of AIC, PDF p.10, sha256:fd9744e006712c6d59f8da05f42769eeed90244d857e031cc70ec41d139446b6 — https://arxiv.org/pdf/1810.09583v1; Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted electronic edition), §7.2, PDF pp.182-184 (AIC from the maximum likelihood estimate; effective number of parameters; WAIC = -2 lppd + 2 p_WAIC), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — http://www.stat.columbia.edu/~gelman/book/BDA3.pdf; CAS Exam MAS-II Fall 2019, Q37 and Q31 — official exam booklet (scan) and final answer key, booklet p.38 (PDF p.42) and p.32 (PDF p.36), key PDF p.48 (both A), sha256:dd761e69d355bb8dbcebacdbd2d889a2355b283f98efc97460d39c5d069f8f65 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-19.pdf; CAS Exam MAS-II Fall 2018, Q22 and Q24 — official exam booklet (scan), booklet pp.22 and 24 (PDF pp.26 and 28), key PDF p.47 (C and D), sha256:0a81ba9f359acaf07d1101b20b0f8040e4a845e6e91e718c7ff965afa9c08ed0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasii_fmasii-18.pdf
- note: The added condition is right, and no issues are open. Confidence is medium because the likelihood form rests on references outside the syllabus; ISLR gives the AIC only for least squares.
