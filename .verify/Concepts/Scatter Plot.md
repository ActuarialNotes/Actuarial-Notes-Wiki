---
target: Concepts/Scatter Plot.md
created: 2026-10-04
---

## [F-001] Scatter plot matrix offered as the screen for multicollinearity, which pairwise views can miss
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: last bullet before the figure
- claim: A scatter plot matrix (all pairs of predictors) is the fastest screen for [[Multicollinearity]].
- evidence: ISLR 2nd ed. §3.3.3 'Collinearity', printed p.102 (PDF p.112): 'A simple way to detect collinearity is to look at the correlation matrix of the predictors… Unfortunately, not all collinearity problems can be detected by inspection of the correlation matrix: it is possible for collinearity to exist between three or more variables even if no pair of variables has a particularly high correlation. We call this situation multicollinearity. Instead of inspecting the correlation matrix, a better way to assess multicollinearity is to compute the variance inflation factor (VIF)' (sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf). A scatter plot matrix shows exactly the pairwise relationships (NIST §1.3.3.26.11: 'Check pairwise relationships between variables'), so in ISLR's terms it screens for pairwise collinearity and by construction cannot show multicollinearity, the case ISLR defines as invisible pairwise.
- source_rank: 2
- proposed_action: Say the matrix screens pairwise collinearity, and that multicollinearity among three or more predictors needs the VIF (ISLR §3.3.3).
- applied: false
- fingerprint: acd9513176b7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: definition (Y vs X, one point per observation) = NIST §1.3.3.26; what to read (related? linear? non-linear? variation changing with X? outliers?) = NIST's questions and its quadratic / heteroscedastic / outlier examples; correlation measures linear association only = ISLR §3.1.3 and Siegrist §4.5 (uncorrelated yet functionally related: X uniform on [-1,1], Y = X^2); widening fan = non-constant variance = ISLR §3.3.3 (funnel shape); variance growing with the mean fitted by the variance power of the exponential family, Gamma p = 2 (SD proportional to mean) = Larsen p.2; high leverage = unusual x, large effect on the fit = ISLR §3.3.3; scatter plot matrix = NIST §1.3.3.26.11 and ISLR pairs() — multicollinearity claim contradicted by ISLR (F-001); examples reasoned first: U-shape with r ~ 0 (keep age, band or add age^2) and wedge (constant variance ruled out, Gamma log-link GLM) agree with the sources; links and figure embed resolve; figure builder draws a U with a near-flat least-squares line, as described.
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 'Scatter Plot', sha256:3232379f988c0b0a21dc0591503b480263e3ff7eb0190c9c2a622ddb09a4b9f9 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26.11 'Scatter Plot Matrix', sha256:8cc21d8e7eb4a8c19340d0358089efb945b82986dd29910a3c2e981aacd3c241 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatplma.htm; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §3.1.3 eq. 3.18 and R^2 = r^2, printed pp.70-71 (PDF pp.80-81); §3.3.3 non-constant variance (funnel), high leverage points, collinearity, printed pp.96-102 (PDF pp.106-112); §2.3.5 pairs() scatterplot matrix, printed p.51 (PDF p.62), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.4 §5 'Covariance and Correlation' (definition; properties incl. -1<=cor<=1 and cor=±1 iff linear w.p.1; independent => uncorrelated, converse fails; indicator variables), sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html; Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2 ('QQ and Box Plots…', 'Tweedie Distributions'), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C Extended Linear Models, tasks 5 and 9, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Medium: rank-2 (ISLR, Larsen) and rank-3 (NIST, Siegrist) agreement on every substantive claim except the multicollinearity bullet (F-001, minor). Overplotting remedies (log scale, transparency, binning) are practice advice not found in a source read.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Last bullet rewritten: the scatter plot matrix now 'screens for pairwise collinearity, as the correlation matrix does — but it can miss Multicollinearity, collinearity among three or more predictors when no pair is highly correlated; ISLR assesses that with the variance inflation factor, VIF(beta_j) = 1/(1 - R^2_{Xj|X-j}), from regressing each predictor on all the others'. Source: ISLR 2nd ed. §3.3.3 'Collinearity', printed p.102 (PDF p.112) — correlation matrix for pairwise collinearity, multicollinearity defined as the pairwise-invisible case, VIF formula quoted; NIST §1.3.3.26.11 (scatterplot matrix = all pairwise plots). Python check: X1..X5 iid N(0,1), X6 = sum + N(0, 0.01) gives max |pairwise r| = 0.447 yet VIF(X6) ~ 500.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Rewritten bullet re-read against ISLR §3.3.3 PDF p.112 (wording, VIF formula) and NIST §1.3.3.26.11 (matrix = pairwise plots); python simulation shows low pairwise r with VIF in the hundreds. Rest of page unchanged since C-001 (definition and what-to-read = NIST §1.3.3.26; r measures linear association only; examples reasoned). Links ([[Multicollinearity]] etc.) and figure embed resolve. F-001 closed; no open findings.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §3.3.3 'Collinearity' (correlation matrix detects pairwise collinearity; multicollinearity among three or more variables with no high pairwise correlation; VIF = 1/(1 - R^2_{Xj|X-j})), printed p.102 (PDF p.112), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26.11 'Scatterplot Matrix' (purpose: check pairwise relationships between variables), fetched 2026-10-05 (per-request Cloudflare token makes the hash fetch-specific), sha256:471a44f7e196205e2a95fb6e3a52bbf4c450be12163411f0a9791101bd9de043 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterb.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 'Scatter Plot', fetched 2026-10-05, sha256:0828907b442403df9720ca82f9ed00c3b60431f45af818a4ee9d70970eee5de3 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm
- note: Medium as before: overplotting remedies are practice advice not found in a source read; every other claim rank-2/3 confirmed.

## [C-003] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- note: Precision note on F-001/R: the simulated max |pairwise r| was 0.451 (theoretical 1/sqrt(5) = 0.447) and VIF(X6) = 487 (seed 1, n = 10000).

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T22:10Z/g8C-chk
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: Diff check: git diff against HEAD (last verified bytes) confined to the body, frontmatter untouched; question files read, no numbers, scenario or answer on the page; page keeps the concept-definitions shape. G8: MAS-I. Added bullets checked: parallel bands against ISLR (3.34)/Fig.3.7 (two parallel lines, different intercepts, common slope); shapeless cloud against NIST §1.3.3.26.1. Medium confidence: reading two parallel bands seen before modelling as a missing categorical variable is the inverse of ISLR's statement (what a two-level predictor draws), not stated in that direction by either source.
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §3.3.3 'Collinearity' (correlation matrix detects pairwise collinearity; multicollinearity among three or more variables with no high pairwise correlation; VIF = 1/(1 - R^2_{Xj|X-j})), printed p.102 (PDF p.112), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26.11 'Scatterplot Matrix' (purpose: check pairwise relationships between variables), fetched 2026-10-05 (per-request Cloudflare token makes the hash fetch-specific), sha256:471a44f7e196205e2a95fb6e3a52bbf4c450be12163411f0a9791101bd9de043 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterb.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 'Scatter Plot', fetched 2026-10-05, sha256:0828907b442403df9720ca82f9ed00c3b60431f45af818a4ee9d70970eee5de3 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm; ISLR 2nd ed., §3.3.1 dummy variables printed pp.83-84 and §3.3.2 eq.(3.34) and Figure 3.7 printed p.90 (a two-level qualitative predictor amounts to two parallel lines with different intercepts and the same slope), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26.1 'Scatter Plot: No Relationship' (Y ranges all over the place for a given X, at every X; conclusion: no relationship), fetched 2026-10-30 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatter1.htm

## [F-002] A log link does not fit a mean that is linear in the predictor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: example 'What does the plot show about a linear regression?', first and last bullets
- claim: The centre of the wedge is linear, and a gamma GLM with a log link fits this pattern.
- evidence: With a log link and insured value entered as it is, the fitted mean is e^(b0 + b1 x), an exponential curve in insured value, not a straight line: CAS Monograph 5, 2nd ed., §2.4.1 (PDF p.20) says the prediction then changes 'by some constant percentage for each unit increase in the predictor'. The same section (PDF p.21) logs the predictor, which gives a power curve e^b0 x^b1, and says this can follow a direct linear relationship. The gamma variance, proportional to the square of the mean, does match the widening spread.
- source_rank: 3
- proposed_action: Say that insured value enters as its logarithm (or that the link is the identity), or drop the statement that the centre is linear.
- applied: false
- fingerprint: 827805f2cd5c

## [F-003] Figure's line rises, while the example beside it gives a correlation of -0.04
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: figure Scatter_Plot.svg and the example 'Should driver age be dropped from the model?'
- claim: The figure of pure premium against driver age shows the near-zero linear trend the example describes.
- evidence: The 24 points drawn have a sample correlation of 0.32 (computed from their coordinates), and the line labelled 'linear fit' visibly rises. The example describes the same U-shaped plot with r = -0.04. The page does not say that the figure is the example's data, so nothing is wrong in the text.
- source_rank: 5
- proposed_action: Redraw the figure's points so that their correlation is near zero.
- applied: false
- fingerprint: 5d617336caba

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass: definition, list, pattern table, leverage, scatter plot matrix and overplotting each compared with a source; the three examples worked before reading their answers; figure looked at and its correlation computed; links and headings resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.1.3 correlation measures linear association, printed p.70 (PDF p.80); §3.3.3 non-constant variance and transforming the response, outliers, high leverage, collinearity and VIF, printed pp.95-102 (PDF pp.105-112), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.3.2 and Fig. 3.7, two parallel lines for a two-level predictor, printed p.90 (PDF p.100), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, Scatter Plot, §1.3.3.26 definition, questions a scatter plot answers, sha256:79bb72ae1b764ef17d97ded9ebde29385ab45132eda9e37ed7399d01d631d60d — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm; NIST/SEMATECH e-Handbook, Scatter Plot: No Relationship, §1.3.3.26.1 no relationship, sha256:f6e0d65601e2b64251e0da50883be3ed8f28229e5229efbcbe2f0a7a2572320c — https://www.itl.nist.gov/div898/handbook/eda/section3/scatter1.htm; NIST/SEMATECH e-Handbook, Scatter Plot: Heteroscedastic, §1.3.3.26.9 linear with spread growing in X; weighting or transforming Y, sha256:ee5ee6b1ad24e7ce6dc42cb5a5fc1044421def1b3b230b2a3342ccb604f90fff — https://www.itl.nist.gov/div898/handbook/eda/section3/scatter9.htm; NIST/SEMATECH e-Handbook, Scatterplot Matrix, §1.3.3.26.11 all pairwise plots, sha256:35035b86e92904e8dc74167b9098e7e038469436bf2f899a321922f63e288b27 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterb.htm; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), Table 1 gamma variance (PDF p.17); §2.4.1 continuous predictors under a log link, logging a predictor (PDF pp.20-21), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Wickham & Grolemund, R for Data Science (1st ed.), §7.5.3 overplotting: transparency, its limit on very large data sets, binning one variable, sha256:020eb0dd0379ac27b4815cf6cd777a7d3791fdaada9d4d87140252d3de3582b9 — https://r4ds.had.co.nz/exploratory-data-analysis.html; Wickham & Grolemund, R for Data Science (1st ed.), ch. 24, log scale for carat and price, sha256:d34d43da392fa5d7bc71fbf989ae18b826787b2cb62ddd013b1f7e02645e7eec — https://r4ds.had.co.nz/model-building.html
- note: One minor issue and one nit are open. Overplotting, unsourced in October, now agrees with R for Data Science. Medium: the table's step from two parallel bands to a missing categorical predictor is an inference from James et al., and several statements rest on NIST.
