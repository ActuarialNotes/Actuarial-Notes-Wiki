---
target: Concepts/Univariate Plot.md
created: 2026-10-04
---

## [F-001] Claims a unimodal and a bimodal symmetric sample always share the same five numbers
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: example 'When the Histogram and the Box Plot Disagree', answer
- claim: The five numbers behind a box plot (min, Q1, Q2, Q3, max) are identical for a symmetric unimodal sample and a symmetric bimodal one, so a box plot simply cannot show two humps.
- evidence: The conclusion holds (a box plot draws only the five numbers and outliers — Siegrist, Random, Ch.6 §6 'Order Statistics', sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html; multiple modes are what a histogram shows — NIST §1.3.3.14, sha256:5dd49706cfe4151a32e35dcae8bf63d421ba68685abf7473588776c7830f065a). But the stated premise is universal and false: recomputed, N(0,1) has Q1, Q3 = -0.674, +0.674 while the symmetric bimodal mixture 0.5 N(-2, 0.5^2) + 0.5 N(2, 0.5^2) has Q1, Q3 = -2.000, +2.000. The five numbers can coincide for a unimodal and a bimodal sample, which is why a box plot cannot distinguish them; they are not in general identical (rank-5 recomputation falsifies the universal claim).
- source_rank: 3
- proposed_action: Say the five numbers can be identical (a unimodal and a bimodal sample can share them), rather than that they are.
- applied: false
- fingerprint: 24cec89dd030

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: one-variable display of centre/spread/shape/outliers = NIST §1.3.3.14 (histogram summarises a univariate data set: centre, spread, skewness, outliers, modes); table rows: histogram -> shape/multimodality (NIST), box plot -> five-number summary/outliers/groups (Siegrist §6.6, NIST §1.3.3.7), ECDF F(x) = (1/n)#{x_i <= x} = Siegrist §6.6 (NIST §1.3.5.16 describes the same step function rising 1/N at each ordered point), QQ plot -> distributional fit (Larsen p.1-2), bar chart of category counts (ISLR §2.3.5 summary() counts per category); ECDF needs no bin width or whisker rule = by those definitions; continuous vs count vs categorical = Siegrist §6.1; overdispersion when variance exceeds the Poisson mean = Larsen p.1; examples worked first — classification of claim count / severity / territory and the box-plot-vs-histogram point — conclusions agree, premise of example 2 overstated (F-001); links and figure embed resolve; figure builder checked (histogram + smooth CDF + box, schematic); scope = MAS-I outline task C9 ('univariate' plots).
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram' (definition, count and density normalisations, questions answered), sha256:5dd49706cfe4151a32e35dcae8bf63d421ba68685abf7473588776c7830f065a — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot' (basic box plot; 'Box plots with fences'), sha256:545e917efab8aae10425dd289461c519de359120fd39d6dc94efa8c324e1f783 — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.5.16 'Kolmogorov-Smirnov Goodness-of-Fit Test' (ECDF definition), sha256:2202a8f4db6dc914c738745ac9f02af75ec55eda274db29280de5c5a5d127c0d — https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §6 'Order Statistics' (sample quantiles and alternatives, IQR, fences, five-number summary, boxplot, empirical CDF), sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §1 'Introduction' (type and level of measurement: continuous/discrete, nominal, ordinal), sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html; Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2 ('QQ and Box Plots…', 'Tweedie Distributions'), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §2.3.5 lab (hist(), pairs(), summary() incl. counts per category for qualitative variables), printed pp.50-52 (PDF pp.61-63), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C Extended Linear Models, tasks 5 and 9, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Medium: definitions confirmed by rank-3 references and Larsen; advice such as plotting exposure by level is practice guidance, not found in a source read. One minor finding open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Example 'When the Histogram and the Box Plot Disagree': 'are identical for a symmetric unimodal sample and a symmetric bimodal one, so a box plot simply cannot show two humps' -> 'can be identical for a symmetric unimodal sample and a symmetric bimodal one, and the box draws nothing between them, so a box plot cannot show two humps'. Support: a boxplot displays only the five numbers (x_(1), q1, q2, q3, x_(n)) and the outliers (Siegrist §6.6); modes are what a histogram shows (NIST §1.3.3.14). Recomputed both directions: N(0,1) quartiles ±0.674 vs mixture 0.5N(-2,0.25)+0.5N(2,0.25) quartiles ±2.000 (not always equal); and n = 11 samples (-4,-2,-1,-0.6,-0.3,0,0.3,0.6,1,2,4) and (-4,-3.6,-1,-0.95,-0.9,0,0.9,0.95,1,3.6,4) both give five numbers (-4,-1,0,1,4) under the halves rule (can be equal).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Edited sentence re-read against Siegrist §6.6 (box plot = five numbers + outliers) and NIST §1.3.3.14 (histogram shows modes); both directions recomputed in python (mixture quartiles differ from normal's; two n=11 samples share (-4,-1,0,1,4)). Rest of page unchanged since C-001 (ECDF definition, table rows, scope). Links and figure embed resolve. F-001 closed; no open findings.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §6 'Order Statistics' (five-number summary (x_(1), q1, q2, q3, x_(n)); boxplot draws the five numbers and the outliers; empirical CDF), sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram' (centre, spread, skewness, outliers, multiple modes), fetched 2026-10-05 (per-request Cloudflare token makes the hash fetch-specific), sha256:65e6e5992ec7900eee386aaa75a674f05da4dfd19a964974182b18d10e39e7ad — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', fetched 2026-10-05, sha256:67a9ab2a3aa2c1cb4abee07ce91609e67053ef2b835dd70ffae07e513305bbdd — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm
- note: Medium as before: rank-3 references; practice advice (plot exposure by level) is guidance, not a sourced claim.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: definition and each row of the table against NIST, Siegrist, Larsen and R for Data Science; a level with little data has a large standard error against ISLR and R for Data Science §3.6; both examples reasoned through before reading their answers (no figures to recompute); rendered figure is a dot plot of claim sizes with one outlier; wiki-links resolve; math delimiters balanced
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram', bins, count and density scales, area one, centre, spread, skewness, outliers, multiple modes (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:32018a88788f0dcb415f507702f6e1a2968edfdc83db64cb2be7ac7657de13b3 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', quartile box holding the middle 50%, fences at 1.5 IQ, whisker to the largest point inside the fence, comparison of groups (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:ff27a8ad386e9b8c5dedf7cfacb037ccaa3e5666c05a76cdf3ceca12dcb99e2d — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm; Siegrist, Random (randomservices.org), Ch.5 'Order Statistics', IQR, fences, potential outliers, five-number summary, boxplot, 'lots of alternatives' for sample quantiles, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html; Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2: QQ and box plots built on order statistics; variance power 2 for the Gamma; Tweedie for zeros combined with continuous positive values, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.10, §10.3: distribution of one variable; data errors found by looking; bar charts and histograms; §10.5 covariation needs a plot of two variables, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.3, §3.6: include a count with any aggregation; summaries of small groups vary more, sha256:4cd855c814236138a07397300c3ea8cb73d193e42c05d1a83f578487fe7ef821 — https://r4ds.hadley.nz/data-transform.html; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed., §3.1.2 p.66 (PDF p.76): standard errors fall as the number of observations grows, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 9 (box, univariate, histograms), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: No issues found. Bar charts of exposure by level and credibility weighting of thin levels are practice guidance, not found word for word in a source. Medium because the definitions rest on rank 3 sources.
