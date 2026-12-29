---
target: Concepts/Fitted Values.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: both examples recomputed before comparison (eta_A = ln 0.5 - 2 = -2.693, mu_A = 0.0677; eta_B = -1.6, mu_B = 0.2019; residuals -0.0677/0.7981; P(N>=1) = 0.183; territory fits 50/30/24 = observed, total 104) - agree; yhat = Xb = Hy, link vs response scale, offset, intercept => residuals sum to zero, R² = cor(y,yhat)², canonical-link balance (Gamma canonical link is inverse per Larsen, so log is non-canonical), fitted vs test error, LMM marginal/conditional checked; links resolve
- sources_checked: Penn State STAT 501 Regression Methods (online course notes), Lesson 11 §11.2 yhat = Xb = Hy, yhat_i = h_i1 y_1 + ... + h_in y_n, sha256:6229ca1803f9d152028893131b323ac3ebdff7b49733518cc14a77a87200dbb9 — https://online.stat.psu.edu/stat501/Lesson11.html; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.2.1 normal equations X'X b = X'y; §2.9.1 fitted values and residuals, PDF pp.6, 49, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.1 estimating equations X'y = X'mu-hat for canonical links (Poisson log, binomial logit, normal identity) reproduce totals and factor margins; §4.3.2 offset = log exposure in the linear predictor, PDF pp.6-7, 10, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.2 mu-hat = g^-1(eta-hat), PDF p.4, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Larsen, 'Generalized Linear Models', CAS Study Note (rev. June 2016), 'Canonical Link Function' pp.2-3, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), §3.2.2 'Three: Model Fit' R² = Cor(Y, Yhat)², printed p.79 (PDF p.89); §2.2.1 and §6.1.1 training vs test error, printed pp.29-33, 227; §4.6/4.7 lab predict(type = "response") vs the logit, printed p.173 (PDF p.183), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Bates, Mächler, Bolker & Walker, 'Fitting Linear Mixed-Effects Models Using lme4' (lme4 vignette, J. Stat. Softw. 2015), eqs (1)-(2) pp.2-3 and predict() re.form, sha256:60474d07bdb3a511f804a6cd2e73494fd8eb5713f532e2382f69c5dea2e8782e — https://cran.r-project.org/web/packages/lme4/vignettes/lmer.pdf
- note: No findings. Mostly rank-3 sources (Rodríguez, PSU, lme4) with ISLR for R² and training error, hence medium.

## [F-001] The log of a fitted mean is described only for indicator predictors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Fitted values of a generalized linear model', paragraph after the formula
- claim: With a log link, the log of a fitted mean is the sum of the intercept and the coefficients that apply to the observation.
- evidence: That holds only when every predictor is an indicator and there is no offset. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.1.2-2.1.3, printed pp.4-6 (PDF pp.14-16), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf: ln(mu) = beta_0 + beta_1 x_1 + ..., so a numeric predictor adds its coefficient times its value, as in 5.8 + 0.1(25) - 0.15(1) = 8.15. Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.3.2, PDF p.10, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf: an offset adds the log of exposure as well. The page's own first example has an offset. The two worked examples are correct.
- source_rank: 3
- proposed_action: Limit the sentence to a model whose predictors are all indicators, with no offset.
- applied: false
- fingerprint: 7d2955fd1c15

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass. Fitted value and residual vs Rodríguez (2.23) and ISLR; matrix form and hat matrix vs Rodríguez §2.9.1; GLM fitted mean, inverse link and offset vs Rodríguez App. B, §4.3.2 and Monograph 5. Examples recomputed first: 49.8 and 2.2; 1.8333, 3.3333, 4.8333; eta -2.6931 and -1.6, means 0.0677 and 0.2019; interaction ln(0.024/0.018) = 0.28768. Links resolve.
- sources_checked: Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.2.1 (2.7), PDF pp.6-7; §2.9.1 residuals (2.23), fitted values Xb = Hy, hat matrix, PDF p.49, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.1.2 and §B.2 fitted values g^-1(eta-hat), PDF pp.3-4, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.3.2 offset = log exposure in the linear predictor, PDF p.10, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.1.2-2.1.3 link, inverse link and worked prediction, printed pp.4-6 (PDF pp.14-16), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.1.1 residuals and fitted line, printed p.62 (PDF p.72); §3.3.2 interaction term (3.31), printed p.88 (PDF p.98), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: One minor issue open. Medium: most results rest on rank-3 lecture notes. Penn State STAT 501, cited before, could not be fetched this time and Rodríguez §2.9.1 covers the same results. The earlier citations for canonical-link balance, mixed models and R's predict() are dropped because that material is no longer on the page.
