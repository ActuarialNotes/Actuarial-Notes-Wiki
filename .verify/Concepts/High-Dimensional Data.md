---
target: Concepts/High-Dimensional Data.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: every bullet checked against ISLR 6.4.1-6.4.4; sigma-hat^2 = RSS/(n-p-1) is the Ch.3 estimator ISLR refers to; distinction from Concepts/High Dimensional Variables.md checked for consistency (rank 4): that page is the many-level categorical rating variable and is linked from Exam 8 (CAS).md only; both examples recomputed in python before reading answers (b1=-50, b0=400, R2=1, n-p-1=0, y(10)=-100; reporting answer matches ISLR 6.4.4) - agree; 11 links resolve; no exam page links this page
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sec.6.4 Considerations in High Dimensions, 6.4.1-6.4.4 (definition p>n and 'p slightly smaller than n'; perfect fit when p >= n; Fig.6.22 n=2 line; Fig.6.23 R2->1, training MSE->0, test MSE up; Cp/AIC/BIC unusable because sigma-hat^2 = 0, adjusted R2 of 1; forward stepwise, ridge, lasso, PCR; tuning crucial; curse of dimensionality; extreme multicollinearity, one of many models, report test-set or CV error) (printed pp.261-267, PDF pp.269-275)
- note: Clean pass. Every claim traces to ISLR 6.4 (rank 2); the Exam 8 'High Dimensional Variables' sense is correctly kept separate.

## [F-001] Says the error-variance estimate goes to 0 as p approaches n
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Estimating the error variance', sentence after the formula
- claim: When p is close to n, the estimate RSS/(n - p - 1) is near 0, and when p + 1 >= n it is undefined.
- evidence: The divisor n - p - 1 shrinks along with the RSS, so the estimate does not approach 0. Rodríguez Ch.2 §2.2.3 (PDF p.8): dividing the RSS by n minus the number of coefficients instead of n corrects the bias, so the estimate averages sigma² for any p with p + 1 < n. Recomputed with 4,000 simulated samples of n = 20 and sigma² = 1: the average estimate is 1.00 at p = 5, 1.00 at p = 15, 1.01 at p = 17 and 1.04 at p = 18. What does fail near p = n is its precision, since few degrees of freedom remain. For p > n, ISLR 2nd ed. §6.4.2 (printed p.264, PDF p.272) says the formula 'yields an estimate sigma-hat² = 0 in this setting'; at p + 1 = n it is 0/0. The page's conclusion, that Cp, AIC, BIC and adjusted R² are unreliable here, matches ISLR.
- source_rank: 2
- proposed_action: Say that with p close to n the estimate rests on very few degrees of freedom and is very variable, that it is 0/0 at p + 1 = n, and that ISLR gives it as 0 when p exceeds n. Needs new wording, so not applied.
- applied: false
- fingerprint: d2a1fd2fbcf3

## [F-002] Training R² of 0.97 is not reachable by chance with 12 predictors and 400 drivers
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: trap 'Reporting the training fit of a selected model'
- claim: A model with 12 of 3,000 candidate telematics predictors, fitted to 400 drivers, can have a training R² of 0.97 and very small p-values with no real predictive power.
- evidence: Recomputed. Forward selection of 12 out of 3,000 unrelated normal predictors for 400 normal responses gave a training R² of 0.29 in each of three runs (0.27 with a heavy-tailed response). Counting every possible set of 12 (about e^76 of them) against the distribution of R² for unrelated predictors, even the best set is very unlikely to pass 0.40; the bound on the chance of 0.97 is about e^-581. The same selection with 20 drivers does reach 0.99. ISLR 2nd ed. §6.4.2 and §6.4.4 (PDF pp.271, 275) shows R² going to 1 when the number of predictors in the model approaches n, not when 12 are used on 400 observations. The lesson, to report test or cross-validated error, is ISLR's and is right.
- source_rank: 2
- proposed_action: Use figures that noise can produce: an R² near 0.3 with these counts, or far fewer drivers if the R² is to be close to 1. The example's numbers are the author's to choose, so not applied.
- applied: false
- fingerprint: 458de9caecd2

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Example recomputed first: slope -50, intercept 400, RSS 0, R² 1, prediction -100: agrees. Every sentence read against ISLR §6.4; the new sentences on p-values after selection and on adjusted R² read against Shalizi Lectures 21 and 26; the behaviour of RSS/(n-p-1) and the trap's figures tested by simulation. Links resolve.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), §6.4.1-6.4.4, printed pp.261-267 (PDF pp.269-275): definition and p slightly smaller than n, perfect fit, Figs 6.22-6.24, Cp/AIC/BIC and adjusted R², forward stepwise/ridge/lasso/PCR, curse of dimensionality, multicollinearity, one of many models, report test or cross-validation error; §3.2.2 RSS falls and R² rises with each added variable, RSE = sqrt(RSS/(n-p-1)), printed p.80 (PDF p.90); §6.1.3 Cp and the error variance, PDF p.241, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Shalizi, 36-401 Modern Regression (Carnegie Mellon, 2015), Lecture 26, §5 'Inference after Selection, Again', PDF p.7: p-values are valid only if the model is chosen independently of the data used to compute them, sha256:15494dc7d5de656062a62ae798ca35b1c5357a8d3c021128bd7fe30d73b54eb3 — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/26/lecture-26.pdf; Shalizi, 36-401 Modern Regression (Carnegie Mellon, 2015), Lecture 21, PDF p.6 (adjusted R² penalizes too little for selection) and PDF pp.13-14 (selection on pure noise gives a significant F test), sha256:dc9377f24df0529e9fdbefd262d70054b8f5a5d74deb9df51581c011b7b612ae — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/21/lecture-21.pdf; Rodríguez, Lecture Notes on Generalized Linear Models (Princeton), Ch.2 Linear Models for Continuous Data, §2.2.3 estimate of sigma² with the bias corrected, PDF p.8, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf
- note: Two minor issues open: the error-variance estimate does not go to 0 as p approaches n, and the trap's R² of 0.97 cannot arise by chance with 12 predictors and 400 drivers. Everything else matches ISLR §6.4.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now states the perfect fit and when it happens. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., 2021), perfect fit when p + 1 ≥ n, PDF pp.270-271, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: The claims that did not change stand on the earlier passes in this log.
