---
target: Concepts/Parameter Estimate Tables.md
created: 2026-10-04
---

## [F-001] p-value and 95% CI given only in z form; t-value tables need the t distribution
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: column table: 'p-value' and '95% CI' rows
- claim: p-value = P(|Z| >= |z-value|) and 95% CI = b ± 1.96 SE(b), presented for tables reporting either a z-value or a t-value.
- evidence: ISLR 2nd ed. §3.1.2 printed p.67 (PDF p.77): under H0 the t-statistic (3.14) has a t-distribution with n-2 degrees of freedom; footnote 3, printed p.66: the 95% interval should use 'the 97.5% quantile of a t-distribution with n-2 degrees of freedom' rather than ~2. ISLR §4.3.2 printed p.136: the z-statistic in logistic-regression output 'plays the same role as the t-statistic'. Rodríguez Ch.2 §2.3.1 (c2.pdf PDF p.9, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f): b_j/SE ~ Student t with n-p df when sigma² is estimated, standard normal only when it is known. For linear-model output ('t value') the p-value is P(|T_(n-p-1)| >= |t|) and the CI uses t_(0.025, n-p-1); e.g. with 3 residual df the multiplier is 3.182, not 1.96.
- source_rank: 2
- proposed_action: Qualify both rows: normal (z) for GLMs with known dispersion (Poisson, binomial) or large samples; t with n-p-1 df when the table reports t values (linear models, or a GLM with estimated dispersion).
- applied: false
- fingerprint: ced44519e494

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: example recomputed before comparison (z = 0.45/0.15 = 3.0, two-sided p = 0.0027 ~ 0.003; e^0.45 = 1.568) - agrees; column definitions, test statistic, significance rule, log-link relativity, baseline level, Fisher-information standard errors checked; figure builder (b ± 2 SE whiskers, prior claim crosses zero) consistent; links and embed resolve; MAS-I task C4 and PCPA C usage consistent
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), §3.1.2 standard errors, t-statistic (3.14), p-values and CIs, Table 3.1, printed pp.66-68 (PDF pp.76-78); §3.3.1 baseline level, printed p.86; §4.3.2 z-statistic, Table 4.1, printed p.136 (PDF p.146), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.3.1 Wald t-test: t with n-p df when sigma² estimated, normal when known, PDF pp.9-10, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.1 information matrix X'WX/phi and large-sample normality of the MLE, PDF pp.5-6, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2 exp(beta_j) multiplies the mean under the log link, PDF p.5, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 4 and 7, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; CAS PCPA Exam & Project Content Outline v.8 (effective Sept 2026, updated 9.9.2026), Domain A task 4 p.4 and 'Performance Evaluation Criteria' p.6, sha256:e22ce369f08e1feec88b1ed8a9273c67fd585b1c62193ea3105fe1fe8077189f — https://www.casact.org/sites/default/files/2024-05/Exam_PCPA_2025_F_Content_Outlines.pdf
- note: Open: F-001 major - the p-value and CI rows are z-only although the table covers t values. Everything else matches ISLR 2nd ed. and Rodríguez.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: p-value and 95% CI rows now give both forms: P(|T_(n-p-1)| >= |t|) and b ± t_(0.025, n-p-1) SE for a t-value; P(|Z| >= |z|) and b ± 1.96 SE for a z-value. New bullet 'Which distribution applies': linear-regression tables report t-values (sigma² estimated from the residuals, t with n-p-1 df under Normal errors, p predictors plus intercept); GLM tables such as Poisson or logistic report z-values (Wald statistics referred to the standard Normal, MLE approximately Normal in large samples); critical values 2.09 at 20 df, 1.98 at 100 df vs 1.96, and 3.18 at 3 df (recomputed in python: 2.086, 1.984, 3.182). Sources: ISLR 2nd ed. §3.1.2 (3.14) t with n-2 df and footnote 3 (97.5% t quantile), printed pp.66-67 (PDF pp.76-77); §4.3.2 'The z-statistic in Table 4.1 plays the same role as the t-statistic', printed p.136 (PDF p.146); Table 4.11 Poisson regression z-statistic, printed p.168 (PDF p.178), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodríguez Ch.2 §2.3.1, c2.pdf PDF pp.9-10 (t with n-p df when sigma² estimated, normal when known; 2.09 at 20 df, 1.98 at 100 df), sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; App. B §B.3.1 (B.10) large-sample normality of the GLM MLE, a2.pdf PDF pp.5-6, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: edited rows and new bullet re-read against ISLR §3.1.2/§4.3.2/Table 4.11 and Rodríguez §2.3.1; t critical values recomputed in python (2.086 @20, 1.984 @100, 3.182 @3); example recomputed (z = 0.45/0.15 = 3.0, two-sided normal p = 0.0027, e^0.45 = 1.568) - agrees and correctly uses the z form for a Poisson GLM; links and embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), §3.1.2 standard errors, t-statistic (3.14) with n-2 df, footnote 3 on the 97.5% t quantile, printed pp.66-67 (PDF pp.76-77); §4.3.2 z-statistic, Table 4.1, printed p.136 (PDF p.146); §4.6.2 Table 4.11 Poisson regression z-statistic, printed p.168 (PDF p.178), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.3.1 Wald t-test: t with n-p df when sigma² estimated, normal when known, CI with t_(1-alpha/2, n-p), PDF pp.9-10, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.1 information matrix X'WX/phi and large-sample normality of the MLE (B.10), PDF pp.5-6, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.3.1-2.3.3 standard error, p-value, confidence interval in GLM output, printed pp.8-10 (PDF pp.18-20), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 4 ('Interpret the extended linear model output from statistical software, such as parameter estimate tables and ANOVA tables') and task 7, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: F-001 resolved. Medium: the n-p-1 df and GLM Wald normality rest partly on rank-3 notes (Rodríguez); ISLR confirms the t/z split.

## [F-002] The intercept is the mean of the base cell only with an identity link
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Base level and the intercept', first paragraph
- claim: With two-level predictors coded as 0/1 indicators, the intercept is the mean response of the base cell. The coefficient of an indicator is the expected difference between its level and the base level.
- evidence: ISLR §3.3.1 printed p.86 (PDF p.96) reads the intercept as the average for the baseline level in a linear regression. Under a log link the intercept is the logarithm of that mean: CAS Monograph 5 §2.4.1 (PDF p.21) gives a mean of e^(beta_0) times the other factors. The page's own frequency example has an intercept of -2.10, which can't be a mean claim frequency; the mean is e^-2.10 = 0.122. The sentence follows a section on a log-link GLM and names no model.
- source_rank: 2
- proposed_action: Limit the two sentences to a linear regression, or say 'the linear predictor of the base cell'.
- applied: false
- fingerprint: f66105670d4f

## [F-003] Mixed model tables can't be read with the same p-value and t distribution
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Test of a coefficient', last sentence before the example
- claim: The fixed-effects table of a linear mixed model is read the same way.
- evidence: Bates et al., Linear Mixed Models with lme4 (arXiv 1406.5823), PDF pp.32 and 34: the fixed-effects table lists an estimate, standard error and t value, and 'there are no p values', because in finite samples the null distributions 'are not t distributed' in general and the approximate degrees of freedom are 'at best ad hoc'. They are normal only as the sample grows. The estimate, standard error and ratio are read the same way, but the n - p - 1 degrees of freedom given just above do not carry over.
- source_rank: 3
- proposed_action: Say which columns are read the same way, and that the degrees of freedom are approximated by another method.
- applied: false
- fingerprint: b4176b7c07b3

## [F-004] Many tables leave out the base level's row
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: opening paragraph and column table
- claim: A categorical predictor has one row for each of its levels.
- evidence: The CAS exam format does list every level, with df 0 for the base level (MAS-I Spring 2018 Q24, PDF p.28). ISLR Table 3.8 (printed p.86, PDF p.96) and Table 4.11 (PDF p.178) and CAS Monograph 5 Table 4 (PDF p.24) have rows only for the levels other than the base level, so a reader of that output has to find the base level elsewhere.
- source_rank: 2
- proposed_action: Say that some software lists the base level with df 0 and some leaves it out.
- applied: false
- fingerprint: 0abd96182e93

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: every column, the Wald statistic, t and z distributions, p-value, confidence interval, linear predictor, base level and change of base level compared with the sources; examples recomputed before comparing: z = 2.5 and p = 0.0124; 0.676 to 2.324; eta = -2.00 and 0.135; 56.0 and -6.0; p-values 0.079 (5 df) and 0.032 (60 df); figure relativities 1.30, 1.51 and 1.20 agree with its bars and only the third interval crosses zero; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.1.2 standard errors, footnote 3 and eq. (3.14), printed pp.66-67 (PDF pp.76-77), Table 3.1 printed p.68 (PDF p.78); §3.3.1 and Table 3.8 printed p.86 (PDF p.96); §4.3.2 z-statistic printed p.136 (PDF p.146); Table 4.11 printed p.168 (PDF p.178), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch. 2 'Linear Models for Continuous Data', §2.3.1 t with n-p df, critical value 1.98 at 100 df, confidence interval (2.11), PDF pp.9-10, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch. 3 'Logit Models for Binary Data', §3.2.3 Wald z statistic against the standard normal, PDF p.12, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.1 large-sample normality of the estimates, PDF pp.5-6, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §§2.3.1-2.3.3 standard error, p-value and confidence interval, PDF pp.18-20; §2.4.1 logged predictor, PDF p.21; §2.4.2 base level, indicator columns, Table 4 and relativities, PDF pp.22-24, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Spring 2018, Q24, official exam paper (scan), parameter table with df 1 and 0 and banded categorical levels, PDF p.28, sha256:12d102c422a45e87674b082ad448ac5e25a495115f963d1a9ac63a9f8f028020 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_spmasi-18.pdf; Bates, Mächler, Bolker & Walker, Linear Mixed Models with lme4 (arXiv 1406.5823), §5.2 fixed-effects table and 'Computing p values', PDF pp.32-34, sha256:901030e6466b79afba9e87da51112a9da1302debd257ad504d759cf9d974d115 — https://arxiv.org/pdf/1406.5823; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.6.7.2 upper critical values of Student's t: 3.182 (3 df), 2.060 (25 df), 1.984 (100 df), sha256:4dcb54ccbae3e302654b45a781df2edb0e837c8a15a6315f1cf26c12022d787b — https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.6.7.1 standard normal table: area from 0 to 2.5 is 0.49379, sha256:fbe323d677378f9707bf1560a94ed418757b923e5ca1b8c72426257f38709b04 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda3671.htm; CAS Exam MAS-I Content Outline 2026, Domain C task 4, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: All formulas and examples agree with the sources. Open: two minor issues (the intercept under a log link; mixed model p-values) and one nit (base level rows). The earlier z-only issue (F-001) stays fixed. Medium because of the open issues and because the GLM tests rest on rank 3 notes.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the mean now says it is under a log link. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Rodríguez, Lecture Notes on GLMs, Ch. 4, eq. 4.2, p.5, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf
- note: The claims that did not change stand on the earlier passes in this log.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Full check. The p-value formula now says it is for a GLM with fixed phi and defines z. Rodríguez §2.3.1 uses the normal distribution when the variance is known and t when it is estimated, and §3.2.3 uses z for a logistic model, so the condition is right. Checked the columns, the t test and interval, the linear predictor, and the base level. Recomputed 2.5 and 0.0124; 0.676 to 2.324; -2.00 and 0.135; 56.0 and -6.0; 0.079 and 0.032.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.1.2 standard errors, footnote 3 and eq. (3.14), printed pp.66-67 (PDF pp.76-77), Table 3.1 printed p.68 (PDF p.78); §3.3.1 and Table 3.8 printed p.86 (PDF p.96); §4.3.2 z-statistic printed p.136 (PDF p.146); Table 4.11 printed p.168 (PDF p.178), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch. 2 'Linear Models for Continuous Data', §2.3.1 t with n-p df, critical value 1.98 at 100 df, confidence interval (2.11), PDF pp.9-10, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch. 3 'Logit Models for Binary Data', §3.2.3 Wald z statistic against the standard normal, PDF p.12, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.1 large-sample normality of the estimates, PDF pp.5-6, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §§2.3.1-2.3.3 standard error, p-value and confidence interval, PDF pp.18-20; §2.4.1 logged predictor, PDF p.21; §2.4.2 base level, indicator columns, Table 4 and relativities, PDF pp.22-24, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Spring 2018, Q24, official exam paper (scan), parameter table with df 1 and 0 and banded categorical levels, PDF p.28, sha256:12d102c422a45e87674b082ad448ac5e25a495115f963d1a9ac63a9f8f028020 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_spmasi-18.pdf; Bates, Mächler, Bolker & Walker, Linear Mixed Models with lme4 (arXiv 1406.5823), §5.2 fixed-effects table and 'Computing p values', PDF pp.32-34, sha256:901030e6466b79afba9e87da51112a9da1302debd257ad504d759cf9d974d115 — https://arxiv.org/pdf/1406.5823; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.6.7.2 upper critical values of Student's t: 3.182 (3 df), 2.060 (25 df), 1.984 (100 df), sha256:e5c055964f1882fb4206a16e50b3744fa8f5324b8e6eea3dfa77f4850758403c — https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.6.7.1 standard normal table: area from 0 to 2.5 is 0.49379, sha256:2b16ecb6906061a7c418eba029e6725eae4ad249ee7e0636c9fb3d7bf8e0bedf — https://www.itl.nist.gov/div898/handbook/eda/section3/eda3671.htm; Rodríguez, Lecture Notes on GLMs, Ch. 4, eq. 4.2, p.5, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf
- note: The added condition is right. F-002 (the intercept is the base mean only without a log link), F-003 (mixed model p-values) and F-004 (some tables leave out the base level) still describe the text, so all three stay open.
