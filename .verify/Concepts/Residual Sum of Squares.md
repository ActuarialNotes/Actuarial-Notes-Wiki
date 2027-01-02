---
target: Concepts/Residual Sum of Squares.md
created: 2026-10-04
---

## [F-001] Tree example says a split must beat every other partition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: example 'RSS as a Decision Tree Split Criterion', last sentence
- claim: A split is accepted if no other partition gives a lower total RSS.
- evidence: ISLR 2nd ed. §8.1.1, eqs (8.1)-(8.3), printed pp.330-331 (PDF pp.338-339): 'it is computationally infeasible to consider every possible partition of the feature space ... we take a top-down, greedy approach that is known as recursive binary splitting', choosing the predictor j and cutpoint s that minimize the RSS of the two resulting regions. Only splits of the form X_j < s versus X_j >= s are compared, not arbitrary partitions of the observations. The example's arithmetic (RSS_L = 2, RSS_R = 2, total 4) is correct.
- source_rank: 2
- proposed_action: Say the chosen split is the one, among all predictors and cutpoints, with the lowest total RSS (wording for a human).
- applied: false
- fingerprint: 920a653b223d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: both examples recomputed before comparison (RSS = 400 + 100 + 100 = 600; tree split RSS 2 + 2 = 4) - agree; definition and SSE alias, OLS minimizes RSS, sigma-hat² = RSS/(n-p-1) df checked, SSTot = SSReg + RSS decomposition, R², tree split criterion checked; links and embed resolve; MAS-I and MAS-II (trees) usage consistent
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), §3.1.1 RSS (3.3), §3.1.3 RSE (3.15)-(3.17) and R², §3.2.2 RSE (3.25) with n-p-1, printed pp.61-80 (PDF pp.71-90); §8.1.1 regression-tree RSS (8.1)-(8.3), printed pp.330-331 (PDF pp.338-339), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Penn State STAT 501 Regression Methods (online course notes), Lesson 2 §2.3-2.6 SSE, SSR = sum(yhat - ybar)², SSTO = SSR + SSE, ANOVA table, sha256:1e70ff328d0ed946e167ac2949a287f8b23c3ae7f407af884fe4c6e447a6be32 — https://online.stat.psu.edu/stat501/Lesson02.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 4 and 7, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One minor wording finding on the tree example (F-001). Otherwise confirmed by ISLR 2nd ed.; the decomposition rests on PSU notes, hence medium.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Tree example's last sentence 'A split is accepted if no other partition gives a lower total RSS' replaced: the tree does not search every partition of the observations; recursive binary splitting compares only splits X_j < s vs X_j >= s and makes the one, over every predictor X_j and cutpoint s, with the lowest total RSS. Source: ISLR 2nd ed. §8.1.1, eqs (8.1)-(8.3), printed pp.330-331 (PDF pp.338-339): 'computationally infeasible to consider every possible partition ... recursive binary splitting ... select the predictor X_j and the cutpoint s such that splitting ... into {X|X_j < s} and {X|X_j >= s} leads to the greatest possible reduction in RSS', sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: edited sentence re-read against ISLR §8.1.1; both examples recomputed in python (RSS = 400+100+100 = 600; tree RSS_L = 2, RSS_R = 2, total 4) - agree; RSS definition, OLS minimizes RSS, sigma-hat² = RSS/(n-p-1), SST = SSR + RSS re-checked; links and embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), §3.1.1 RSS (3.3) and least squares minimizes RSS, printed p.62 (PDF p.72); §3.2.2 TSS and RSS in the F-statistic (3.23) printed p.76 (PDF p.86), RSE with n-p-1 (3.25) printed p.80 (PDF p.90); §8.1.1 regression-tree RSS (8.1), recursive binary splitting (8.2)-(8.3), printed pp.330-331 (PDF pp.338-339), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Penn State STAT 501 Regression Methods (online course notes), Lesson 2 §2.6 ANOVA table: SSR, SSE, SSTO, df add up, MSR, MSE, F* = MSR/MSE, sha256:1e70ff328d0ed946e167ac2949a287f8b23c3ae7f407af884fe4c6e447a6be32 — https://online.stat.psu.edu/stat501/Lesson02.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 4 ('Interpret the extended linear model output from statistical software, such as parameter estimate tables and ANOVA tables') and task 7, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: F-001 resolved. All substantive claims confirmed by the syllabus reading (ISLR) with PSU for the decomposition, hence high.

## [F-002] Last product shown does not give the stated RSS
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: example 'Software reports Residual standard error: 4.74', second bullet
- claim: RSS = 22.47 x 493 = 11,077.
- evidence: The rounded factors shown give 22.47 x 493 = 11,077.71, which rounds to 11,078. The unrounded 4.74^2 = 22.4676 gives 11,076.53, which rounds to the 11,077 stated. The method, RSS = RSE^2 (n - p - 1), agrees with James et al., An Introduction to Statistical Learning, 2nd ed., eq. (3.25), printed p.80.
- source_rank: 2
- proposed_action: Write the product as 4.74^2 x 493 = 11,077.
- applied: false
- fingerprint: 33c8c62ecbd0

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: every formula and statement compared with the sources; all four examples recomputed before comparing (600; TSS 4.6667, RSS 0.1667, regression 4.5, line refitted; 22.4676 and 11,076.5; tree split 2 + 2 = 4); figure looked at, areas 400, 100, 100 match the first example; links and headings resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.1.1 RSS and least squares, printed p.62 (PDF p.72); §3.1.3 eqs (3.15)-(3.17) RSE, TSS, R^2, TSS - RSS as the variability explained, printed pp.69-70 (PDF pp.79-80); §3.2.2 eq. (3.23) and E{RSS/(n-p-1)} = sigma^2, printed p.76 (PDF p.86); RSS falls when a variable is added, eq. (3.25), printed p.80 (PDF p.90); §8.1.1 eqs (8.1)-(8.3), printed pp.330-331 (PDF pp.338-339), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Random, §5.7 Sample Correlation and Regression, 'Sums of Squares': SST = SSR + SSE, r^2 = SSR/SST, degrees of freedom, sha256:1009a5a6a129ee5592aed6c2b914973ae82bb7e7685c477c4c205dbe47fd7072 — https://www.randomservices.org/random/sample/Covariance.html; CAS Exam MAS-I Content Outline 2026, Domain C task 4, ANOVA tables (p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: All formulas and answers agree with the sources. One rounding nit is open. The Penn State page cited in October could not be fetched (certificate error); Siegrist replaces it for the split of the total sum of squares.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the decomposition now says least squares with an intercept, which is what makes the cross term zero. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Shedden, Regression Notes: Least Squares, residuals sum to zero and are orthogonal to x, slide 12, sha256:a5bd6e211288d845a8edd8e3c541920708ca811800460599c1484e7f9a6b2f7a — https://dept.stat.lsa.umich.edu/~kshedden/Courses/Regression_Notes/least-squares.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., 2021), eq. 3.17, PDF p.80, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: The claims that did not change stand on the earlier passes in this log.
