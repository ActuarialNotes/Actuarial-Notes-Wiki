---
target: Concepts/Principal Components Analysis.md
created: 2026-10-05
---

## [F-001] PC1 score called 'the average' of the predictors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: minor
- status: open
- locus: example 'Computing the First Principal Component', answer, last sentence
- claim: z_1i = 0.707 x_1i + 0.707 x_2i is the average of the two standardized predictors.
- evidence: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) eqs. 12.2-12.3 (PDF p.506), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf: scores are z_i1 = sum_j phi_j1 x_ij with sum_j phi_j1^2 = 1. Recomputed (rank 5): eigenvalues of S = [[1, 0.6],[0.6, 1]] are 1.6 and 0.4 with phi_1 = (1/sqrt2, 1/sqrt2) and PVE_1 = 0.80 - all as stated - but 0.707 x1 + 0.707 x2 = sqrt2 x (x1 + x2)/2, i.e. 1.414 times the average. The score is proportional to the average, not equal to it; a score computed as the plain average is off by sqrt2.
- source_rank: 2
- proposed_action: Say 'is proportional to (sqrt2 times) the average'. Not applied.
- applied: false
- fingerprint: 28694b35294d

## [F-002] MAS-I sense (principal components regression) absent
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: minor
- status: open
- locus: whole page (scope); bullet 'Used for dimensionality reduction before fitting models'
- claim: PCA is presented only as an unsupervised technique (ISLR Ch 12); its regression use is one unlinked bullet.
- evidence: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06) (PDF p.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf) assigns James Ch 6 in full; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §6.3.1 (PDF p.261), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, uses PCA 'as a dimension reduction technique for regression' (PCR: regress on the first M score vectors, M chosen by cross-validation - ISLR p.516), with PLS (§6.3.2) as the supervised alternative. CAS Exam MAS-II Content Outline 2026 (PDF p.4, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf) assigns Ch 12, the page's sense. Concepts/ has no Principal Components Regression or Partial Least Squares page, and MAS-I questions masi-2019f-028 (PCR) and masi-2019s-037 (PCR/PLS) link this page. Content is correct for MAS-II; the MAS-I sense (PCR, M as a CV-chosen tuning parameter, directions chosen without Y vs PLS) is missing. Flagged, not reconciled.
- source_rank: 1
- proposed_action: Add a short PCR/PLS paragraph, or create PCR/PLS concept pages and link them. Authoring - not applied.
- applied: false
- fingerprint: 81e1de006f53

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: page read in full, no prior log; exam pages linking it: MAS-II (tasks 8-9) - also 4 MAS-I questions; arg-max with unit norm against ISLR 12.3; PVE_m = lambda_m/sum lambda_j against eq. 12.10 + footnote 2 (variances are eigenvalues); orthogonality, scaling (PDF pp.513-514), scree/elbow (PDF p.515) against ISLR; example recomputed (eigenvalues 1.6/0.4, PVE 0.80); link and figure embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §6.3.1 PCR (PDF p.261), §12.2.1-12.2.4 eqs. 12.1-12.10, footnote 2, scaling, sign, scree plot/elbow (PDF pp.505-516), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), James reading list (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; CAS Exam MAS-II Content Outline 2026, Domain C tasks 5-6 (PDF p.3), James reading list (PDF p.4), sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Notation, not error: ISLR takes eigenvectors of X^T X (centred X), the page of S - same vectors; ISLR's scree plot is PVE vs m, the page's lambda_m vs m - same shape. Two minor findings open (score 'is the average'; PCR sense missing).

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Example's last sentence now reads 'z_1i = 0.707 x_1i + 0.707 x_2i = sqrt2 (x_1i + x_2i)/2 is proportional to (sqrt2 times) the average of the two standardized predictors, not equal to it'. Recomputed (numpy): eigenvalues of S = [[1,.6],[.6,1]] are 1.6 and 0.4, phi_1 = (1/sqrt2, 1/sqrt2) = (0.7071, 0.7071), PVE_1 = 0.80. Basis: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) eqs. 12.2-12.3 (PDF p.506; scores z_i1 = sum_j phi_j1 x_ij, sum of squared loadings = 1), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Added the MAS-I sense as a bullet linking [[Principal Components Regression]] and [[Partial Least Squares]] (both pages now exist): PCR fits Y by least squares on the first M score vectors instead of the p predictors, M chosen by cross-validation; the directions are found without using Y, so nothing guarantees they are the best for predicting it; PLS is the supervised alternative that uses Y; PCA as an unsupervised method in its own right is MAS-II. The old 'dimensionality reduction before fitting models' bullet now reads 'Used for visualization of high-dimensional data, and to derive a few features for a supervised fit'. Sources: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §6.3 eq. 6.17 and §6.3.1 (PDF pp.260-261: PCA 'as a dimension reduction technique for regression'), PDF p.267 ('M, is typically chosen by cross-validation'; directions 'identified in an unsupervised way, since the response Y is not used'), PDF p.268 ('no guarantee that the directions that best explain the predictors will also be the best directions to use for predicting the response'; PLS 'a supervised alternative to PCR'), §12.2 (PDF p.505: derived variables for supervised learning; data visualization), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), James reading list (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf (James Ch 6 on MAS-I); CAS Exam MAS-II Content Outline 2026, Domain C tasks 5-6 (PDF p.3) and James reading list (PDF p.4), sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf (James Ch 12, PCA tasks, on MAS-II).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: re-pass after run-3707 resolutions of F-001/F-002: whole log read; both edits re-read against ISLR (sqrt2-times-average wording vs eqs. 12.2-12.3 unit-norm loadings; MAS-I PCR bullet vs PDF pp.260-261, 267-268 and p.505 'derived variables for use in supervised learning'; MAS-I/MAS-II split vs both 2026 outlines); unchanged claims re-checked (argmax under unit norm vs 12.3, eigenvectors/eigenvalues vs footnote 2, orthogonality p.507, PVE vs 12.10, scaling pp.513-514, scree p.515); example recomputed in numpy (eigenvalues 1.6/0.4, phi_1 = (0.7071, 0.7071), PVE_1 = 0.80, 0.707 = sqrt2/2); 4 wiki links and the figure embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §6.3 eqs. 6.16-6.18 and §6.3.1 (PDF pp.259-261), §6.3.1-6.3.2 PCR M by cross-validation, unsupervised directions, PLS as supervised alternative (PDF pp.267-268), §12.2.1 eqs. 12.1-12.4 and footnote 2 (PDF pp.505-507), §12.2.3 PVE eq. 12.10 and scree plot (PDF pp.511-513), scaling (PDF pp.513-514), number of components/scree (PDF p.515), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), James reading list Chapters 1-7 incl. Ch 6 (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), Domain C tasks 5-6 PCA (PDF p.3), James reading list Ch 12 (PDF p.4), sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Re-pass binding the run-3707 edits. Notation only: ISLR's scree plot is PVE vs m and its eigenvectors are of X^T X (centred); the page uses lambda_m and S - same directions, same shape.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: new 'closest surfaces' bullet against ISLR §12.2.2; rest re-read
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §12.2.2 Another Interpretation of Principal Components, pp.503-504 (PDF 509-510), Fig. 12.2, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Delta pass after the SRM G8 writer's edits (commit 54b25be3b): every added passage read against the source at its locator; unchanged content was verified against the same source bytes in the prior pass in this log, re-read on the page for consistency with the new passages; wiki-links and figure embeds resolve. Checked by a different agent from the writer. ISLR p.503: 'principal components provide low-dimensional linear surfaces that are closest to the observations'; first loading vector 'is the line in p-dimensional space that is closest to the n observations (using average squared Euclidean distance)'; first two 'span the plane that is closest'. ISLR assumes centred columns (footnote 3). Prior sources (MAS-I/MAS-II outlines) not re-read; the unchanged claims rest on the prior pass.

## [F-003] Example's loadings are not the first principal component of its data
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: example 'What is the score of the first observation?'
- claim: Three observations of two variables are (2, 9), (6, 5) and (7, 10). The first principal component has loadings 0.6 and a positive second loading (0.8).
- evidence: The three observations fix the first principal component, and it is not (0.6, 0.8). ISLR eq. 12.3 (PDF p.506) defines it as the unit vector that maximizes the variance of the scores. Centred, the data are (-3, 1), (1, -3), (2, 2), with sums of squares 14 and 14 and cross product -2, so the maximum is at (0.7071, -0.7071), with sum of squared scores 16. The loadings (0.6, 0.8) give 12.08. The page's arithmetic for the score, 0.6(-3) + 0.8(1) = -1.0, is right for the loadings it states. The CAS question it resembles (MAS-I Spring 2018 Q26) also states loadings its two observations do not give.
- source_rank: 2
- proposed_action: Use data whose first component does have loadings (0.6, 0.8), for example (2, 4), (5, 8) and (8, 12), where the first score is -5; or say the loadings come from a larger data set.
- applied: false
- fingerprint: 22a158cc8ebb

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: Full pass on the rewritten page. Score formula, centring, unit-norm constraint, sign ambiguity and closest line against ISLR §12.2.1-12.2.2 and §12.2.4; second and later components uncorrelated and perpendicular against PDF p.507; PVE against eq. 12.10, eigenvalues as variances against footnote 2; scaling against PDF pp.513-514; scree plot against PDF p.515. Both examples recomputed before reading the answers (score -1.0; eigenvalues 1.6 and 0.4, share 0.80), and the first component of the three-point data set computed from the data. Links resolve; figure shows PC1 along the longest spread and PC2 at right angles.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy; MAS-I reading), §6.3.1 (PDF pp.260-264, 267: closest line, scores, perpendicular components, standardizing) and §12.2 eqs. 12.1-12.10 with footnote 2 (PDF pp.505-515: definition, unit-norm loadings, PVE, eigenvalues, scaling, sign flip, scree plot), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (the copy served on 2026-12-29), James reading list, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; CAS Exam MAS-II Content Outline 2026 (the copy served on 2026-12-29), Domain C tasks 5-6 (PDF p.3), James Ch. 12 (PDF p.4), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: One minor issue open: the score example's loadings are not the first component of the three points it lists. The definitions and formulas agree with ISLR.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The example now uses (2, 4), (5, 8) and (8, 12). Centred, these are (-3, -4), (0, 0) and (3, 4), which lie exactly along (0.6, 0.8), so that is the unit vector with the largest score variance (ISLR eq. 12.3, PDF p.506). A numerical decomposition gives the same. The first score is 0.6(-3) + 0.8(-4) = -5.0, as the page says.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Boxes against eqs. 12.2-12.3, 12.5-12.7, 12.10 and the 1 - RSS/TSS form under 12.11; cumulative PVE identity checked numerically on a random 9 x 4 centred matrix for M = 1, 2, 3; all three examples recomputed (-5.0, 0.80, 0.85); perpendicularity, sign flip, scaling, scree plot and closest-line claims; the first example's data decomposed numerically (first component (0.6, 0.8))
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §12.2 eqs. 12.1-12.11 with footnote 2, PDF pp.505-516; §6.3.1, PDF pp.261-264, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-II Content Outline 2026, Domain C tasks 5-9 (PDF p.3) and James ch. 10 and 12 in the text references (PDF p.4), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf; NIST/SEMATECH e-Handbook §6.5.5.1 (component variances are the eigenvalues; Kaiser's rule), sha256:c243d3d32896fa65ba2890043c92d39913d239dd6ddacb3875ad30562cab0436 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc551.htm; NIST/SEMATECH e-Handbook §6.5.5.2 (eigenvalues of R sum to p, the trace), sha256:beead93884079645581d1c0ed320dd77ba4c481a25d31896b109b441003dee71 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc552.htm
- note: Corrected this run: the score box now says each x_ij is less its variable's mean (ISLR assumes centred data, PDF p.506), and the first example uses data whose first component does have the stated loadings (F-003).
