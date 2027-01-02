---
target: Exam MAS-II (CAS).md
created: 2026-10-09
---

## [F-001] Learning objectives list 36 tasks; the outline lists 21, and the page's numbering no longer matches the Source Material codes
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: major
- status: open
- locus: ## Learning Objectives, numbered tasks in Domains A-D
- claim: Domain A has 7 tasks, B 7, C 15 and D 7 (36 in all), presented as the exam's tasks and cited by the Source Material codes A1-A2, B1-B4, C1-C9, C10-C11, D1-D4.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), pp.2-3, lists A1-A2, B1-B4, C1-C11 and D1-D4 (21 tasks). Diff with links stripped: A1 and A2 correspond to page A1-A2 (A1 reads link labels 'Limited Fluctuation Credibility', 'Bühlmann Credibility', etc. where the outline has '(limited fluctuation), Bühlmann, ...'); page A3-A7 (full-credibility standard, EPV/VHM, conjugate priors, empirical Bayes, complement of credibility) are not on the outline. B: page B1, B2, B5 add clauses to outline B1, B2, B3 ('and distinguish fixed effects from random effects'; 'including random intercept ...'; 'using the Likelihood Ratio Test, AIC and BIC'); page B6 says 'the model structure' for outline B4's 'the linear mixed model structure'; page B3, B4, B7 (variance components/ICC, REML vs ML, BLUP) are not on the outline. C: page C1, C2, C7, C13 (supervised/unsupervised and bias-variance, CV and bootstrap, out-of-bag error, regularization) are not on the outline; page C4, C6, C9, C11, C12, C14, C15 add clauses to outline C2, C4, C6, C8, C9, C10, C11 ('by cost-complexity pruning'; '- bagging, random forests and boosting -'; 'including the scree plot'; 'including the dendrogram and the choice of linkage'; 'including the role of the activation function ...'; 'the confusion matrix'; 'quantile plot'); page C5 has 'a set of decision trees' where outline C3 prints 'a set decision of trees' (a typo in the source). D: page D1 and D7 add clauses to outline D1 and D4; page D2, D3, D5 (stationarity/differencing, ACF/PACF identification, decomposition and exponential smoothing) are not on the outline. Because the page's tasks are renumbered, the outline's codes now point at different tasks: outline C10-C11 (predictive accuracy, Goldburd and Salis) are page C14-C15, while the Source Material's 'C10-C11' line on the page lands on clustering outputs and neural networks; 'C1-C9' for James covers page C1-C9, which includes CV/bootstrap and omits clustering and neural networks.
- source_rank: 1
- proposed_action: Restore Domains A-D to the outline's 21 tasks in its words and numbering (A1-A2, B1-B4, C1-C11, D1-D4), keeping links only on the outline's own words. Move the vault-added material that is within the assigned readings into the ### topic lists rather than the task list. Not auto-fixed: removing the 15 added tasks drops concept links that appear nowhere else in their callout (e.g. Posterior Distribution, Exact Credibility, Complement of Credibility, Hidden Layer, Extended Linear Model, Correlogram, Prediction Interval, Backward Shift Operator, AIC, BIC), which changes the exam's syllabus concept set and is a scope decision.
- applied: false
- fingerprint: f4681e495420

## [F-002] Exponential smoothing, cross-validation, the bootstrap and regularization are on the page but outside the assigned readings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: major
- status: open
- locus: Domain C tasks C1, C2, C13 and ### Learning framework; Domain D task D5 and ### Trend and seasonality
- claim: Domain C tasks and lists include Cross-Validation, Bootstrap and Regularization (C2, C13, '### Learning framework'); Domain D task D5 says 'smooth it with exponential smoothing' and '### Trend and seasonality' lists Exponential Smoothing.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), p.4, assigns James et al. 2nd ed. 'Chapters 1 (Background reading only), 2.2, 4.4.2 (Confusion Matrix Only), 8, 10, 12' and Cowpertwait 'Chapters 1-5 (excluding Sections 3.3 and 3.4), 6, 7 (Sections 7.1, 7.2 and 7.3)'. James et al. 2nd ed. CAS-hosted PDF bookmark outline (https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f): Ch 5 'Resampling Methods' (5.1 Cross-Validation, 5.2 The Bootstrap) and Ch 6 'Linear Model Selection and Regularization' are not assigned. The outline mentions James 5.1 and 5.2 only on p.5 as recommended MAS-I review for candidates with a MAS-I waiver. Cowpertwait contents (library TOC scan, https://obalkyknih.cz/file/toc/233741/pdf, sha256:64c8d1acd2d515e84acce255da1766a7b544603ad1096f40b2ed7949bc4d791c, PDF p.3): '3.4 Exponential smoothing and the Holt-Winters method' (3.4.1 Exponential smoothing, 3.4.2 Holt-Winters method), which the outline excludes. Section 1.5.4 'Smoothing' (inside 1.5 Decomposition of series, PDF p.2) is assigned; exponential smoothing is not. Every link in a learning-objective callout counts as a MAS-II syllabus concept, so readiness and study plans include these.
- source_rank: 1
- proposed_action: Remove Exponential Smoothing from Domain D, and Cross-Validation, Bootstrap and Regularization from Domain C, or mark them plainly as MAS-I review. Scope decision; not auto-fixed.
- applied: false
- fingerprint: 1e54f8e3c288

## [F-003] Domain C readings line omits Salis
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: minor
- status: open
- locus: Domain C, **Readings:** line
- claim: '**Readings:** James et al. · GLM'.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), p.3, Domain C 'Readings: - James et al. - GLM - Salis'. P.4 cites 'Salis, A., "Measures of Predictive Accuracy," CAS Study Note, November 2025', abbreviation Salis, tasks 'C3 & C10', source OP, linked to https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf (read: 'Updated: November 6, 2025', 'Measures of Predictive Accuracy, Study Note for MAS-II', Anthony T. Salis, PDF p.1, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010).
- source_rank: 1
- proposed_action: Add 'Salis' to the Domain C readings line.
- applied: true
- fingerprint: 9aec0da36aa5

## [F-004] Source Material omits the Salis study note
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: major
- status: open
- locus: ## Source Material
- claim: The callout lists 5 sources (Cowpertwait, Goldburd, James, Tse, West); the Salis study note is absent.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), p.4, the Complete Text References table has 6 citations, the sixth 'Salis, A., "Measures of Predictive Accuracy," CAS Study Note, November 2025', for C3 & C10. The study note (https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010, PDF p.1) covers Gini index for node purity, entropy, lift, Gini index for lift and confusion-matrix ratios. No Resources/Books page exists for it. quiz/src/data/syllabusVintages.ts already notes the shelf adds Salis because the page lacks it. A candidate reading the callout as the reading list misses one assigned reading.
- source_rank: 1
- proposed_action: Write a Resources/Books page for Salis (2025) from the study note, then add it to the Source Material callout ('C3, C10') with the title count {6 Sources}, and drop the shelf's workaround in syllabusVintages.ts. Needs a new page; not auto-fixed.
- applied: false
- fingerprint: 1fce2431293c

## [F-005] Source Material lines gave task codes only; the outline's chapter scopes were absent
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: minor
- status: open
- locus: ## Source Material, indented bullet under each reading
- claim: Each reading carried only its codes: Cowpertwait 'D1-D4', Goldburd 'C10-C11', James 'C1-C9', Tse 'A1-A2', West 'B1-B4'.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), p.4: Cowpertwait 'Chapters 1-5 (excluding Sections 3.3 and 3.4), 6, 7 (Sections 7.1, 7.2 and 7.3)'; GLM 'CAS Monograph #5, 2nd edition ... Chapter 7'; James et al. '2nd ed. ... Chapters 1 (Background reading only), 2.2, 4.4.2 (Confusion Matrix Only), 8, 10, 12. Exam questions will not be sourced directly from Chapter 1.'; Tse 'Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, and 9.1-9.2'; West '3rd Edition ... All chapters, excluding coding examples; Additional Notes on Shrinkage Means (http://www-personal.umich.edu/~bwest/shrinkage.doc)'. Without these a candidate cannot tell that only Chapter 7 of the GLM monograph, or only four chapters' sections of Tse, are examinable.
- source_rank: 1
- proposed_action: Add each reading's scope after its codes, in the outline's words.
- applied: true
- fingerprint: c399a8b1807c

## [F-006] Three domain preambles depart from the outline's wording
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: nit
- status: open
- locus: Domain A, C and D preambles
- claim: A: 'credibility-weighted estimates'. C: '... strengths and weaknesses to select the most appropriate procedure'. D: 'the ARIMA (Auto Regressive Integrated Moving Average) time series model'.
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), p.2 A: 'calculate credibility weighted estimates.' p.3 C: 'recognize their inherent strengths and weaknesses to be able to select the most appropriate procedure for the learning task at hand.' p.3 D: 'the basic applications of the Auto Regressive Integrated Moving Average (ARIMA) time series model.' The B preamble matches word for word, links stripped.
- source_rank: 1
- proposed_action: Restore the outline's words; links kept on the same words.
- applied: true
- fingerprint: 692ef167aafd

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- resolves: F-003
- status: resolved
- note: Domain C readings line now reads 'James et al. · GLM · Salis', as on outline p.3.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- resolves: F-005
- status: resolved
- note: Each Source Material line now carries the outline p.4 scope after its codes, word for word. syllabus_lint: 0 errors, 0 warnings.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- resolves: F-006
- status: resolved
- note: A, C and D preambles now read as on outline pp.2-3, links stripped.

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- status_set: in_review
- checks_run: Lead: 4-hour exam (outline p.1: 4 hours, 4.5-hour appointment), four domains, ACAS. Prerequisites callout against outline p.5 Assumed Knowledge (calculus, probability, linear algebra at the pre-regression level, mastery of MAS-I): consistent. Domain titles and weights A 15-25, B 10-20, C 40-50, D 15-25 match p.2. Preambles: B word for word; A, C, D fixed (F-006). Tasks diffed phrase by phrase, links stripped, against pp.2-3: 36 on the page vs 21 on the outline (F-001, open). Topic scope spot-checked against assigned chapters: exponential smoothing, CV, bootstrap, regularization outside (F-002, open); predictive-accuracy items match Goldburd 7.2-7.3 and Salis. Readings lines: A Tse, B West, D Cowpertwait match; C lacked Salis (F-003, fixed). Source Material: 5 of 6 citations; Salis missing (F-004, open); codes A1-A2, B1-B4, C1-C9, C10-C11, D1-D4 match p.4; scopes added (F-005). Link names (title, author, year) agree with p.4 citations. Sitting: CAS page links only the 2026 outline; next window Oct 28 - Nov 5, 2026; app examSittings MAS-II row and examPdfLinks 'mas-ii' agree. syllabus_lint: 0 errors, 0 warnings. 262 wiki-links, all resolve exact (vault_links).
- sources_checked: CAS, Exam Content Outline — Modern Actuarial Statistics II (MAS-II), 2026 (MASII_CO_S_2026 v06 2026_1_13, 6 pp.), PDF pp.1-6 incl. link annotations, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; CAS, Exam MAS-II — Modern Actuarial Statistics-II exam page, read 2026-10-09: windows July 29 - August 4, 2026 and October 28 - November 5, 2026 (register by Sep. 29, 2026); '2026 Content Outline' the only outline linked, sha256:0b8e99645a8185c88b514201e1b60ed881d27b51442f616af4baab416d4f2f48 — https://www.casact.org/exam/exam-mas-ii-modern-actuarial-statistics-ii; Salis, Measures of Predictive Accuracy, CAS Study Note for MAS-II, updated November 6, 2025, PDF p.1, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010 — https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf; James et al., An Introduction to Statistical Learning 2nd ed., CAS-hosted PDF, bookmark outline, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, GLMs for Insurance Rating, CAS Monograph 5, 2nd ed., bookmark outline Ch 7, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer 2009), contents, library TOC scan PDF pp.1-3, sha256:64c8d1acd2d515e84acce255da1766a7b544603ad1096f40b2ed7949bc4d791c — https://obalkyknih.cz/file/toc/233741/pdf
- note: in_review: delivery, weights, preambles, readings and Source Material codes and scopes now match the outline, but the task list (F-001), four out-of-scope topics (F-002) and the missing Salis source page (F-004) remain open as major findings; each needs a scope or authoring decision. Page edits: three preambles, Domain C readings line, five Source Material scope lines.

## [C-002] Delta re-check after the G3 re-linking; current outline
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:08Z/4700
- date: 2026-10-18
- note: Git history deepened (fetch --deepen=200). Last checked commit cb521624 (2026-10-09 pass, in_review). Changes since, to HEAD 78dd3e21: two re-links only, both in Domain A - task 6 'structural parameters' and the ### Credibility procedures bullet 'structural parameters' now point at [[Empirical Bayes Credibility]] instead of [[Bühlmann Credibility]]. Task 6 is one of the vault-added tasks (F-001), not outline text; Empirical Bayes estimation of the structural parameters is the subject of the bullet's own concept and of Tse Ch.9 (assigned 9.1-9.2, outline p.4), so the re-link is consistent and needs no change. Current outline: the CAS MAS-II exam page (read today, sha256:a3a6e5a2...) links only the '2026 Content Outline' (MASII_Content_Outlines_2026.pdf, sha256:babf0548..., the one the page cites) and lists the Oct 28 - Nov 5, 2026 and Jan 27 - Feb 2, 2027 windows; no Fall 2026 or 2027 outline is published, so the 2026 outline is current for both. Outline C3 prints 'a set decision of trees'; the page reads 'a set of decision trees' - a typo inside the source, logged here, not a vault error.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:08Z/4700
- date: 2026-10-18
- resolves: F-002
- status: resolved
- note: Applied within the clean-up limits (content-plan §1.2 rule 2: delete what the source contradicts). The four topics are the vault's own additions, not outline text (outline pp.3-4 Domain C tasks 1-11 and Domain D tasks 1-4 name none of them). Deleted: Domain C task 'Estimate test error by cross-validation ... by the bootstrap' and task 'Apply regularization to control model complexity in a linear or extended linear model' (C tasks renumbered 1-13); the clause ', and smooth it with exponential smoothing' from Domain D task 5; [[Cross-Validation]], [[Bootstrap]], [[Regularization]] from ### Learning framework and the clause '; bootstrap variability by the Standard Deviation of the resampled estimates'; [[Exponential Smoothing]] from ### Trend and seasonality. Basis: outline p.4 assigns Cowpertwait 'Chapters 1-5 (excluding Sections 3.3 and 3.4)', and the contents scan (sha256:64c8d1ac..., PDF p.3) puts '3.4.1 Exponential smoothing' inside 3.4; James et al. is assigned 'Chapters 1 (Background reading only), 2.2, 4.4.2 (Confusion Matrix Only), 8, 10, 12' - not Ch.5 (resampling) or Ch.6 (regularization); outline p.5 names ISLR 5.1 and 5.2 only as MAS-I review, which the page's Prerequisite callout ('All concepts from MAS-I') already covers. Concepts leaving the MAS-II syllabus set: Cross-Validation, Bootstrap, Regularization, Exponential Smoothing, Extended Linear Model, Sampling Distribution, Standard Deviation. Kept: Bias-Variance Tradeoff and Test error / Mean Square Error (James 2.2, assigned). syllabus_lint: 0 errors, 0 warnings; test_syllabus_lib + test_syllabus_pipeline: 28 tests OK; publication_readiness --check MAS-II: G2, G3, G6 still pass.

## [C-003] F-001 read for the maintainer (left open)
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:08Z/4700
- date: 2026-10-18
- note: F-001 stays open as a scope call. Restoring Domains A-D to the outline's 21 tasks (A1-A2, B1-B4, C1-C11, D1-D4, pp.2-3) is mechanically a deletion, and it would fix the Source Material codes, which today point at the wrong tasks (outline C10-C11 = page C12-C13 now). But it drops these concept links from the MAS-II syllabus set, most of them inside assigned readings and tagged on real MAS-II paper questions: AIC (16 questions), BIC (6), Posterior Distribution (25), Maximum Likelihood Estimation (6), Nested and Crossed Factors (3; West Ch.8 'Crossed Random Factors', Routledge TOC), Correlogram (Cowpertwait 2.3, assigned), Exact Credibility, Hidden Layer (James Ch.10), Prediction Interval, Residual, Complement of Credibility (1 question; not evidently in Tse 6-9). My read: restore the 21 tasks in the outline's words and keep the in-reading concepts by listing them in the ### topic lists (which are the vault's own and need a writer, rule 2), then re-check; drop Complement of Credibility unless a Tse section is cited. Tried mechanically in this run (scratch only): syllabus_lint stays clean on the 21-task list.

## [C-004] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:08Z/4700
- date: 2026-10-18
- status_set: in_review
- checks_run: delta diff cb521624..HEAD (two re-links, consistent); casact.org exam page for a newer outline (none); F-002 settled by deletion against outline p.4 + Cowpertwait contents; F-001 and F-004 re-read against outline pp.2-4; syllabus_lint, test_syllabus_lib, test_syllabus_pipeline, publication_readiness --check MAS-II
- sources_checked: CAS, Exam Content Outline — Modern Actuarial Statistics II (MAS-II), 2026 (MASII_CO_S_2026 v06 2026_1_13), PDF pp.1-6, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; CAS, Exam MAS-II — Modern Actuarial Statistics-II exam page, read 2026-10-18: '2026 Content Outline' the only outline linked; windows Oct 28 - Nov 5, 2026 and Jan 27 - Feb 2, 2027, sha256:a3a6e5a216691e4995b823b45d304f8ca8cbc70cdc4e07370734b8b167defe8f — https://www.casact.org/exam/exam-mas-ii-modern-actuarial-statistics-ii; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer 2009), contents, library TOC scan PDF pp.2-3 (1.5 Decomposition, 2.3 The correlogram, 3.4 Exponential smoothing and the Holt-Winters method), sha256:64c8d1acd2d515e84acce255da1766a7b544603ad1096f40b2ed7949bc4d791c — https://obalkyknih.cz/file/toc/233741/pdf; West, Welch & Galecki, Linear Mixed Models 3rd ed., Routledge product page, Table of Contents (Ch.8 Models for Data with Crossed Random Factors), sha256:f12634bb020648718b44cad8b1038f03ba0a040c7ef9e5440308249d771ed765 — https://www.routledge.com/Linear-Mixed-Models-A-Practical-Guide-Using-Statistical-Software/West-Welch-Galecki/p/book/9781032019321
- note: in_review: F-002 resolved (exponential smoothing, cross-validation, bootstrap, regularization removed as outside the assigned readings). Two majors remain open: F-001 (36 vault tasks vs the outline's 21 - scope call, read logged) and F-004 (no Resources/Books page for the Salis study note - needs a writer). Rule 1: open major -> in_review.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:15Z/724f
- date: 2026-10-18
- resolves: F-004
- status: resolved
- note: Fixed by commit 552572f8: Source Material now lists [[Measures of Predictive Accuracy (Salis - 2025)]] with 'C3, C10 — CAS Study Note, November 2025' and the count reads {6 Sources}, matching outline p.4 (six citations; Salis 'CAS Study Note, November 2025', C3 & C10). The Resources/Books page exists and is verified in this run. The proposed action's last step, dropping the shelf's Salis workaround in quiz/src/data/syllabusVintages.ts, is a code change outside this page, left for the coordinator.

## [C-005] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:15Z/724f
- date: 2026-10-18
- status_set: in_review
- checks_run: delta only: git diff HEAD~1 (552572f8) — one Source Material bullet added and {5 Sources} -> {6 Sources}; bullet name, codes and scope vs outline p.4; position follows the outline's alphabetical citation order (Cowpertwait, Goldburd, James, Salis, Tse, West); link resolves; six bullets counted
- sources_checked: CAS, Exam Content Outline — Modern Actuarial Statistics II (MAS-II), 2026 (MASII_CO_S_2026 v06), PDF pp.3-4 (Domain C tasks and readings; Complete Text References) incl. link annotations, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: in_review: the delta checks out against the outline (F-004 resolved). F-001 (36 vault tasks vs the outline's 21, a scope call for the maintainer) stays open as a major, so the page cannot be verified (rule 1). Nothing else on the page was touched.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:claude-code
- run_id: 2026-10-18T18:16Z/d3cd
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Maintainer decision D23 (2026-10-18, docs/content-plan.md §6): the outline's 21 tasks restored in its words and numbering (A1-A2, B1-B4, C1-C11, D1-D4; MASII_CO_S_2026 v06 pp.2-3), links kept on the outline's own words; the vault's finer concepts (Posterior Distribution, AIC, BIC, Hidden Layer, Correlogram, Prediction Interval, …) moved to *Key concepts:* lines. The concept set is unchanged (diffed against HEAD), and the page's numbering now matches the Source Material codes.

## [F-007] Domain B preamble capitalises 'Linear Mixed Models' where the outline has lower case
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T18:21Z/201b
- date: 2026-10-18
- severity: nit
- status: open
- locus: Domain B preamble
- claim: 'Candidates should understand the structure of [[Linear Mixed Model]]s, including ...' (renders 'Linear Mixed Models').
- evidence: CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06 2026_1_13; https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b), p.2, Domain B: 'Candidates should understand the structure of linear mixed models, including how to accommodate models with correlated observations ...'. Every other preamble and all 21 tasks, links reduced to their displayed text, match pp.2-3 character for character.
- source_rank: 1
- proposed_action: Write the link as [[Linear Mixed Model|linear mixed models]]; same target, outline's case.
- applied: true
- fingerprint: 76e866b8a835

## [F-007/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T18:21Z/201b
- date: 2026-10-18
- resolves: F-007
- status: resolved
- note: Domain B preamble now reads '[[Linear Mixed Model|linear mixed models]]', as on outline p.2; link target unchanged, so the concept set is unchanged.

## [F-008] Key concept Exact Credibility sits in Tse 8.4, outside the assigned 8.1-8.2
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T18:21Z/201b
- date: 2026-10-18
- severity: minor
- status: open
- locus: Domain A, task 2, *Key concepts:* line
- claim: Task A2's key concepts list [[Exact Credibility]], so it counts as a MAS-II syllabus concept.
- evidence: CAS Exam MAS-II Content Outline 2026 (sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b, https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf) p.4 assigns Tse 'Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, and 9.1-9.2'. Tse, Nonlife Actuarial Models (Cambridge 2009), printed Contents p.x (publisher preview PDF p.12, sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404, https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf): '8.1 Bayesian inference and estimation', '8.2 Conjugate distributions', '8.3 Bayesian versus Buhlmann credibility', '8.4 Linear exponential family and exact credibility'. The concept's own fact-check log (.verify/Concepts/Exact Credibility.md) also records 'Tse treats exactness in 8.3-8.4, outside the assigned 8.1-8.2'. The C-003 read that D23 was decided on listed Exact Credibility among concepts 'most of them inside assigned readings' without placing it; this is the new evidence. The conjugate pairs of 8.2 may show the Bayesian premium is linear without the name (the preview does not include Ch.8's text, so this could not be checked). The other Domain A-D key concepts were placed: Tse 6.2/6.3/7.2/8.1/8.2/9.1 by contents; James 2.2, 4.4 (confusion matrix), 8.1-8.2, 10.1-10.7, 12.1-12.4 by full-text search; Goldburd Ch.7 and Salis by full-text search; Cowpertwait 1.5, 2.2-2.3, 4.2-4.5, 6.3, 7.2 by contents; West all chapters.
- source_rank: 2
- proposed_action: Maintainer: drop [[Exact Credibility]] from A2's key concepts, or keep it under D23 if 8.2's conjugate-pair treatment is judged to cover it (needs a reading of Tse 8.2). Not auto-fixed: it changes the syllabus concept set and reverses part of a maintainer decision.
- applied: false
- fingerprint: fd7c76ed9ce7

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T18:21Z/201b
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: full pass after D23: 4 preambles and 21 tasks diffed character for character against outline pp.2-3 with links reduced to their displayed text (key-concept lines excluded; C3's 'a set decision of trees' kept as printed); domain titles and weights vs p.2; readings lines vs pp.2-3; six Source Material lines (names, codes, scopes) vs p.4; prerequisite callout vs p.5; lead's 4 hours vs p.1; every key concept placed in its domain's assigned sections (James, Goldburd, Salis by full-text search; Tse, Cowpertwait, West by contents); ### topic-list concepts are a subset of the key concepts plus Statistical Learning, Mean Square Error (James 2.2) and Exposure Base (Buhlmann-Straub, Tse 7.4)
- sources_checked: CAS, Exam Content Outline — Modern Actuarial Statistics II (MAS-II), 2026 (MASII_CO_S_2026 v06 2026_1_13), PDF pp.1-6: delivery p.1, domains and weights p.2, Domain A-D preambles, tasks and readings pp.2-3, Complete Text References p.4, Assumed Knowledge p.5, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; James et al., An Introduction to Statistical Learning 2nd ed., CAS-hosted PDF, full-text search located by bookmark section (2.2, 4.4, 8.1-8.2, 10.1-10.7, 12.1-12.4), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, GLMs for Insurance Rating, CAS Monograph 5, 2nd ed., full-text search, Ch.7 Model Validation and Selection, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Salis, Measures of Predictive Accuracy, CAS Study Note for MAS-II (Nov 2025), full-text search, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010 — https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, printed Contents pp.ix-x (PDF pp.11-12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer 2009), contents, library TOC scan PDF pp.2-6, sha256:64c8d1acd2d515e84acce255da1766a7b544603ad1096f40b2ed7949bc4d791c — https://obalkyknih.cz/file/toc/233741/pdf; West, Welch & Galecki, Linear Mixed Models 3rd ed., Routledge product page, Table of Contents (Chs 1-9, Apps A-C), sha256:92d5e15fd36f955bae4b032095aa1b1f6ce8ab8c20ff57d7df47283321d6454a — https://www.routledge.com/Linear-Mixed-Models-A-Practical-Guide-Using-Statistical-Software/West-Welch-Galecki/p/book/9781032019321
- note: Verified, medium. Every task, preamble, weight and Source Material line now matches the 2026 outline (one nit, F-007, fixed: B preamble case). F-008 (minor, open): Exact Credibility is in Tse 8.4, outside the assigned 8.1-8.2. Confidence medium because Tse, West and Cowpertwait are commercial and were read at contents level only: Prediction Interval (Cowpertwait 5.9 'Forecasting from regression' / 'Prediction in R'), Predictive Distribution (Tse 8.1), Complement of Credibility (Tse 6.3 partial credibility) and Intraclass Correlation (West, all chapters) are placed by section title, not by the text.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Domain titles and weights, four preambles and 21 tasks compared word for word with outline pp.2-3, with links reduced to the words shown: all match. Readings lines, six Source Material entries with their task codes and chapters (p.4), prerequisites (p.5) and the 4-hour length (p.1). Every link leads to a page. The added Cross-Correlation: Cowpertwait §3.2.2 is not among the excluded 3.3 and 3.4, and its p.46 introduces the cross-correlation function for building approvals leading building activity.
- sources_checked: CAS Exam MAS-II Content Outline (MASII_CO_S_2026 v06 2026_1_13), pp.1-6, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; CAS, Exam MAS-II page, labels this outline for January/February and April/May 2027, sha256:5554a197b364edf9383a32f905ca82d521acace61a0d25ad843a348f087b0be5 — https://www.casact.org/exam/exam-mas-ii-modern-actuarial-statistics-ii; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), Contents, PDF pp.2-6, sha256:64c8d1acd2d515e84acce255da1766a7b544603ad1096f40b2ed7949bc4d791c — https://obalkyknih.cz/file/toc/233741/pdf; Cowpertwait & Metcalfe, Introductory Time Series with R (Springer, 2009), chapter preview, Ch.3 pp.45-46, §§3.2.1-3.2.2, sha256:aa814aba1c6b51c7ecf76c9b89ce562cef652e8ab2c2d6dc75848d2e2acbea4a — https://page-one.springer.com/pdf/preview/10.1007/978-0-387-88698-5_3; Tse, Nonlife Actuarial Models (Cambridge, 2009), publisher preview, Contents pp.ix-x (PDF pp.11-12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §§8.1-8.4, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf; Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 9, §§9.1-9.3, sha256:40eebe6032ec3d5f4d4c77655f66bec52ee819ef3b80d3e382abe4db101985a4 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S9.pdf; James et al., An Introduction to Statistical Learning, 2nd ed. (CAS-hosted), fetched, unchanged since the October 2026 check of its sections, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, GLMs for Insurance Rating, CAS Monograph 5, 2nd ed., fetched, unchanged since the October 2026 check of Ch.7, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Salis, Measures of Predictive Accuracy (CAS Study Note, November 2025), fetched, unchanged since the October 2026 check, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010 — https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf; West, Welch & Galecki, Linear Mixed Models, 3rd ed., publisher page, Table of Contents, sha256:1d4aa226cc38753da4f0fc78a4a4cb596fe1807f3e1c0228cdd043e946398bc0 — https://www.routledge.com/Linear-Mixed-Models-A-Practical-Guide-Using-Statistical-Software/West-Welch-Galecki/p/book/9781032019321
- note: No new issues. CAS has replaced the outline file, but it still carries version stamp v06 2026_1_13 and was exported again on 19 November 2026. Nothing this page takes from it has changed. The earlier file could not be fetched, so the two were compared through this page and the record of the last check, not file against file. F-008 stays open: Exact Credibility is Tse §§8.3-8.4, outside the assigned 8.1-8.2. Key concepts other than Cross-Correlation were placed in the October 2026 check and were not placed again.
