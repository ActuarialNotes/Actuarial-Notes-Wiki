---
target: Concepts/Cross-Validation.md
created: 2026-10-04
---

## [F-001] k = 5 or 10 framed as bias vs computation; ISLR's main reason is bias vs variance
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: nit
- status: open
- locus: body, bullet 'k-fold' (line 20)
- claim: k = 5 or 10 is the standard compromise between bias and computation.
- evidence: ISLR 2nd ed. §5.1.3-5.1.4 (printed pp.203-206, PDF pp.212-215, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf): computation is 'the most obvious advantage', but 'a less obvious but potentially more important advantage of k-fold CV is that it often gives more accurate estimates of the test error rate than does LOOCV. This has to do with a bias-variance trade-off ... one performs k-fold cross-validation using k = 5 or k = 10, as these values have been shown empirically to yield test error rate estimates that suffer neither from excessively high bias nor from very high variance.' The page's next bullet does say LOOCV has high variance, so the content is present; only the stated rationale for 5 or 10 drops the variance side.
- source_rank: 2
- proposed_action: Change 'between bias and computation' to 'between bias and variance (and computation)'. Not applied.
- applied: false
- fingerprint: 61c143ac5187

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: CV_(k) vs ISLR (5.3); LOOCV leverage shortcut vs ISLR (5.2) (least-squares only, 'does not hold in general'); LOOCV low bias / high variance vs ISLR §5.1.4; k = 5 or 10 rationale (F-001 nit); non-nested comparisons vs ISLR §6.1.3; selection inside the folds vs ISLR p.271 and Monograph 5 §4.3.4; time-ordered/grouped folds vs Monograph 5 §4.3.1 and §4.3.4 (temporal split; shared events leak across random splits); both examples re-read (CV minimum 395 at model 3); links resolve; figure checked by SVG title/labels only
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §5.1 Cross-Validation (printed pp.198-206, PDF pp.207-215); §6.1.3 'Validation and Cross-Validation' (printed p.235, PDF p.243); §6.5.1 lab (printed p.271, PDF p.279), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §4.3.1 out-of-time validation PDF p.50; §4.3.4 cross validation PDF pp.51-52, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Verified, medium: the time-ordered/grouped-data bullet rests on CAS Monograph 5 (rank 3); one nit open (F-001).

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: k-fold bullet: 'k = 5 or 10 is the standard compromise between bias and computation' replaced by 'k = 5 or 10 is the standard choice, a bias-variance compromise: each fit uses (k-1)n/k observations, so the bias is modest, and the k training sets overlap less than LOOCV's, so the estimate has lower variance - at a cost of only k fits'. Source: ISLR 2nd ed. §5.1.4 'Bias-Variance Trade-Off for k-Fold Cross-Validation', printed pp.205-206 (PDF pp.214-215): computation aside, k-fold 'often gives more accurate estimates of the test error rate than does LOOCV. This has to do with a bias-variance trade-off'; each training set has approximately (k-1)n/k observations; LOOCV averages highly correlated fits and so has higher variance; 'one performs k-fold cross-validation using k = 5 or k = 10, as these values have been shown empirically to yield test error rate estimates that suffer neither from excessively high bias nor from very high variance', sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: edited bullet re-read against ISLR §5.1.4; CV_(k) vs ISLR (5.3); LOOCV leverage shortcut vs ISLR (5.2) (least squares only; 'does not hold in general'); LOOCV low bias / high variance vs §5.1.4; direct estimate of test error vs ISLR §6.1.3; selection inside the folds vs ISLR p.271 ('use only the training observations to perform all aspects of model-fitting - including variable selection') and Monograph 5 §4.3.4; time-ordered folds and leakage of shared events vs Monograph 5 §4.3.1 and §4.3.4 (temporal split); example re-read (CV minimum 395 at model 3); links resolve; figure not re-checked (generated, out of scope)
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §5.1.2-5.1.4 printed pp.202-206 (PDF pp.211-215); §6.1.3 printed p.232 (PDF p.240); §6.5.3 lab printed p.271 (PDF p.279), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §4.3.1 Train and Test PDF p.50; §4.3.4 Cross Validation PDF pp.51-52, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Resolve run: F-001 closed. Medium: the time-ordered and grouped-data bullet rests on CAS Monograph 5 (rank 3), which supports splitting by time and keeping events that hit many policies out of both sides; holding out whole groups is the same logic applied to repeated policies, not a quoted rule.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:23Z/2047
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: delta check of the link-only edit in c7887a25 against the target page and the cited reading; rest of the page unchanged since its prior pass
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §5.1.2-5.1.4 printed pp.202-206 (PDF pp.211-215); §6.1.3 printed p.232 (PDF p.240); §6.5.3 lab printed p.271 (PDF p.279), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §4.3.1 Train and Test PDF p.50; §4.3.4 Cross Validation PDF pp.51-52, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Delta pass for one link: the time-ordered bullet now adds 'or an out-of-time test set ([[Model Training and Evaluation]])'. Goldburd §4.3.1 PDF p.50 (already a source of this page) recommends a split on a time variable for out-of-time validation, especially for common-event perils such as wind. Rest of the page unchanged.

## [F-002] The model-choice example relies on a condition its question leaves out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: example 'Which model is chosen?', first answer line
- claim: The training MSE falls with every added term, so it cannot choose between the models.
- evidence: The question only says there are 'five candidate models' with their two sets of MSEs. It never says that each model adds terms to the one before, which the answer assumes. James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §6.1.3 printed p.232 (PDF p.240), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf: 'the training error will decrease as more variables are included in the model'. The rule is about models of increasing size. The choice of model 3 (lowest cross-validated MSE, 395) is right either way.
- source_rank: 2
- proposed_action: Say in the question that the models are listed from fewest terms to most.
- applied: false
- fingerprint: cd40a788fe1c

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass. Validation set approach (random split, varies by split, overstates test error) vs ISLR §5.1.1; LOOCV formula vs (5.1), no randomness vs §5.1.2; leverage shortcut vs (5.2), least squares only; k-fold formula vs (5.3), k = n special case, k = 5 or 10; bias and variance table vs §5.1.4; selection inside the folds vs ISLR p.271 and Monograph 5 §4.3.4; coefficient stability across folds vs Monograph 5 §6.4; target encoding vs scikit-learn; credibility procedures vs Couret & Venter. Examples recomputed first: line 1.5 + 2x, leverages 0.7/0.3/0.3/0.7, training MSE 1.25, LOOCV 3.6848 by the shortcut and by refitting four times (page 3.68); minimum 395 at model 3. Figure: the five fold errors average 415. Links resolve.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §5.1.1-5.1.4 printed pp.198-206 (PDF pp.207-215), eqs (5.1)-(5.3); §6.1.3 printed p.232 (PDF p.240); §6.5.1 lab printed p.271 (PDF p.279), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §4.3.4 Cross Validation, printed pp.41-42 (PDF pp.51-52); §6.4 Assessing Model Stability, printed p.74 (PDF p.84), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.9.1 h_ii is the i-th diagonal element of the hat matrix, PDF p.49, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf; Couret & Venter, Using Multi-Dimensional Credibility to Estimate Class Frequency Vectors in Workers Compensation (ASTIN Bulletin 38(1), 2008), printed pp.78-80 (PDF pp.7-9): credibility estimators compared by the sum of squared prediction errors on held-out years, sha256:ce50d8a0fbc395621d29dd153836b0303a269d94697bb1932b5f334b47ebba18 — https://www.casact.org/sites/default/files/2021-03/8_Couret_Venter.pdf; scikit-learn User Guide, 'Preprocessing data', Target Encoder: each fold is encoded with the encodings learnt on the other k-1 folds, to prevent target leakage, sha256:0d90381c7e5cb0f62efbc50d4f49000064a2be17c83057636721da8259176b73 — https://scikit-learn.org/stable/modules/preprocessing.html; Tschalzev et al., 'TabPrep: Closing the Feature Engineering Gap in Tabular Benchmarks' (arXiv 2606.02384), 'Out-of-Fold Target Encoding' (the term), sha256:1e4c6e22be352b242e02ccafb96202413d71401313c03a1370b4f3fd89eb9e97 — https://arxiv.org/pdf/2606.02384
- note: Core material is from ISLR (a MAS-I reading). Medium because the credibility use, coefficient stability and out-of-fold encoding rest on rank-3 sources. One nit open.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the shortcut now says it is for a least squares fit. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., 2021), LOOCV shortcut, PDF p.211, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: The claims that did not change stand on the earlier passes in this log.
