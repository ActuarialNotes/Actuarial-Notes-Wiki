---
target: Concepts/Regression Spline.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: Checked against ISLR2 §7.3-7.4 text read this session, with eq (7.10) rendered as an image: (7.9) intercept + K+3 basis functions, truncated power basis (7.10) and the third-derivative-only discontinuity, K knots -> K+1 polynomials, 8 df for a piecewise cubic with one knot, each constraint frees one df, degree-d spline definition, cubic spline K+4, linear spline, natural spline boundary linearity, more stable / narrower bands, footnote 4 (5 knots including the 2 boundary knots, 9 df, 9-4 = 5, counted as 4 once the constant is absorbed), knots at uniform quantiles (4 df -> 3 interior knots at the 25th/50th/75th percentiles), K by CV RSS, splines vs polynomials (§7.4.5), fixed df of four per term in GAMs. Table rows: 4(K+1) and K+4 are in ISLR. The degree-d row K+d+1 is derived on the page from ISLR's own definition (d+1 coefficients per region, d continuity constraints per knot). Tibshirani's spline notes confirm it (truncated power basis of m+k+1 functions). The natural-cubic row K with the boundary knots counted among K agrees with ISLR footnote 4 and with Tibshirani (m basis functions for m knots t1..tm). Both examples recomputed in python before reading the answers: 24, 19, 12, 9, 7, 5 and the ranking; fhat(2) = 2.68, fhat(6) = 3.236, fhat(10) = 2.932, fhat(3) = 2.87, f''' 0.06 -> -0.012, jump -0.072. All match. The natural-spline count of 5 in the example includes the intercept, consistent with the table. 6 links resolve; LaTeX balanced.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R (2nd ed., Springer 2021), §7.3-7.4 'Basis Functions' / 'Regression Splines', eqs (7.7)-(7.10) and footnotes 3-4, printed pp.294-300 (PDF pp.302-308); §7.5.1 smoothing-spline knots, printed p.302 (PDF p.310); §7.7.1 GAMs with natural splines, printed p.308 (PDF p.316), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Tibshirani, R., 'Splines' lecture notes, Advanced Methods for Data Analysis (CMU 36-402/36-608, Spring 2014), §1.1-1.4 pp.1-3 (kth-order spline with m knots: truncated power basis g1..g_{m+k+1}; natural spline of order k with knots t1..tm spanned by m basis functions; smoothing spline = penalised regression on the natural-spline basis with knots at every xi), sha256:c13ed5ee6e5dd83ac887822c8d3382780013343effeaacf09ccdebf620b6958b — https://www.stat.cmu.edu/~ryantibs/advmethods/notes/smoothspline.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list p.6 (James et al. Chapters 5, 6 and 7 assigned to tasks C1-C9), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Clean pass. The flagged derived df rows are correct: K+d+1 for a degree-d spline, and K for a natural cubic spline when the boundary knots are counted among the K.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: Full pass on the rewritten page. Definition of a degree-d spline, truncated power basis and the jump in the third derivative only (7.10), K + 4 coefficients, K + 1 regions, one degree of freedom removed per constraint, knots at quantiles and K by cross-validation, against ISLR; K + d + 1 against Tibshirani's basis of m + k + 1 functions; natural cubic spline with K degrees of freedom, boundary knots counted, against ISLR footnote 4 and Tibshirani's m basis functions; hinge functions, slope change and break points chosen by eye against Goldburd. Recomputed before reading the answers: f(6) = 3.236, jump -0.072; 24, 9, 12 and 7; 8 and 4. Links resolve.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy; MAS-I reading), §7.3-7.4, eqs. 7.7-7.10 and footnote 4, printed pp.294-300 (PDF pp.302-308); §7.5.1 smoothing-spline knots, printed pp.301-302 (PDF pp.309-310), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Tibshirani, R., 'Smoothing Splines' lecture notes (CMU 36-402/36-608, Spring 2014), §1.1-1.4 pp.1-3, sha256:c13ed5ee6e5dd83ac887822c8d3382780013343effeaacf09ccdebf620b6958b — https://www.stat.cmu.edu/~ryantibs/advmethods/notes/smoothspline.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §5.4.4 piecewise linear functions and hinge functions, printed pp.53-55 (PDF pp.63-65), and §5.4.5 natural cubic splines, printed p.55 (PDF p.65), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (the copy served on 2026-12-29), James Ch. 7 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: No issues found.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the counts now say they are degrees of freedom and when each applies. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., 2021), degrees of freedom of a cubic spline, PDF p.305; natural spline footnote 4, PDF p.307, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: The claims that did not change stand on the earlier passes in this log.
