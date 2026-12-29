---
target: Concepts/Polynomial Regression.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: Checked against ISLR2 Ch 7 text read this session: (7.1) model, least squares on x..x^d, d > 3 or 4 unusual, strange shapes near the boundary, Var fhat(x0) = l0' C l0 (footnote 1, stated there for d = 4; the page's general-d l0 is the same construction), +/-2 SE approx. 95% band under normal errors, coefficients not of interest, logistic polynomial (7.3) for wage > 250, global structure vs step functions, basis b_j = x^j and inference tools (7.7), degree-15 polynomial vs natural cubic spline with 15 df (§7.4.5/Fig 7.7), use in GAMs. Both examples recomputed in python before reading the answers: fhat(5) = 7.2, l0'Cl0 = 0.040, SE 0.20, band (6.8, 7.6); the C matrix is positive definite; p(30) = 0.0356, p(50) = 0.0759. All match. 7 links resolve; LaTeX balanced.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R (2nd ed., Springer 2021), §7.1 'Polynomial Regression', eqs (7.1)-(7.3) and footnote 1, printed pp.290-292 (PDF pp.298-300); §7.2 opening, printed p.292; §7.3 eq (7.7), printed p.294 (PDF p.302); §7.4.5 and Fig 7.7, printed pp.300-301 (PDF pp.308-309); §7.7.1 building blocks, printed p.309 (PDF p.317), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), reading list p.6 (James et al. Chapters 5, 6 and 7 assigned to tasks C1-C9), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Clean pass against the syllabus reading.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: full pass on the rewritten page: model, least squares fit, usual degree, boundary behaviour, global fit, reading the fitted function, variance of the fitted value and the band of two standard errors compared with ISLR; examples recomputed before comparing: 3 coefficients and 7.2; variance 0.040, SE 0.20, band 6.8 to 7.6, and 0.265 when each covariance is counted once; the covariance matrix is positive definite; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §7.1 eqs (7.1)-(7.2) and footnote 1, printed pp.290-292 (PDF pp.298-300); §7.2 global structure, printed p.292 (PDF p.300); §7.4.5 and Fig. 7.7 behaviour at the boundaries, printed pp.300-301 (PDF pp.308-309), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, §4.1.4.1 Linear Least Squares Regression, a quadratic is linear in its parameters, sha256:cbbcf220201123fcf433b581a515bf75e45a5c0aa4d933fdef736fa01b16d02e — https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm; CAS Exam MAS-I Content Outline 2026, reading list, James et al. Chs. 5-7, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: No issues found. ISLR writes the variance for degree 4; the page's general form is the same construction.
