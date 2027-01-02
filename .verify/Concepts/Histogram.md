---
target: Concepts/Histogram.md
created: 2026-10-04
---

## [F-001] Figure's density-scale bars total about 0.82, under the overlaid fitted density
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: nit
- status: open
- locus: figure (Media/Figures/Histogram.svg, built by scripts/figures_exam_mas_i.py histogram())
- claim: The figure draws a density-scale histogram (y-axis 'density') with a 'fitted density' curve over the bars, illustrating the page's statement that density-scale bars have total area 1 and can be overlaid on a fitted density.
- evidence: NIST e-Handbook §1.3.3.14: with counts divided by n times the class width 'the area (or integral) under the histogram is equal to one' and this is the normalisation to use when overlaying a density (sha256:5dd49706cfe4151a32e35dcae8bf63d421ba68685abf7473588776c7830f065a — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm). Recomputed from the builder: bars of width 2 with heights 0.075, 0.101, 0.083, 0.058, 0.038, 0.024, 0.015, 0.009, 0.005, 0.003 have total area 0.822; the curve is a Gamma(shape 1.9, scale 3.1) density, whose bin averages are 0.0789, 0.1216, 0.1025, 0.0732, 0.0483, 0.0304, 0.0186, 0.0111, 0.0065, 0.0038 and whose mass beyond 20 is only 0.010. Every bar from the second on sits about 20% below the curve, so the picture shows a poor fit rather than a density-scale histogram matching its density (rank-5 recomputation; falsifies, does not confirm).
- source_rank: 3
- proposed_action: Rescale the bar heights in the generator (histogram() in scripts/figures_exam_mas_i.py) to the density's bin averages, or to a sample drawn from it, and regenerate; do not hand-edit the SVG.
- applied: false
- fingerprint: b98674920f21

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: definition (equal-width bins = NIST's 'most common form'; bar area proportional to count; picture of the density) and density-scale height n_j/(n w) with total area 1 = NIST §1.3.3.14 normalisation 2 and R hist(freq = FALSE); count scale = NIST normalisation-free form; shape/skew/outliers/multiple modes read off a histogram and used to choose the distributional model = NIST 'what the histogram shows'; spike-at-zero plus continuous positive part -> Tweedie (compound Poisson-gamma) = Larsen p.2; bin-number rules sqrt(n) and Sturges ceil(log2 n + 1) = Smile Histogram API (Sturges is R's default breaks); examples recomputed before reading answers: 180/(500 x 2000) = 1.8e-4 and 36%; sqrt(64) = 8, 1 + log2 64 = 7, 64/32 = 2 per bin — all match; links and figure embed resolve; figure builder checked (F-001 nit); scope = MAS-I outline task C9 ('histograms').
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram' (definition, count and density normalisations, questions answered), sha256:5dd49706cfe4151a32e35dcae8bf63d421ba68685abf7473588776c7830f065a — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; Smile (Statistical Machine Intelligence and Learning Engine) Java API, smile.math.Histogram: bins(n) square-root rule and sturges(n) k = ceil(log2(n) + 1), sha256:1a0502638b9edbf8b5b7bb5a4ad62e41fc6dd0be3bcf9ae6947be2f3977b37c5 — http://haifengl.github.io/api/java/smile/math/Histogram.html; R Documentation, graphics::hist (breaks = "Sturges" default; freq = FALSE plots densities with total area one), sha256:77630f10cde01668526e0e8ed07b58a325b5bf0a4e235713c7420789c3d92397 — https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html; Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2 ('QQ and Box Plots…', 'Tweedie Distributions'), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C Extended Linear Models, tasks 5 and 9, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Medium: the sources for the definition and rules are rank 3 (NIST, R/Smile documentation); the bin-width trade-off and the tail remark versus a QQ plot are standard reasoning not found verbatim in a source read. Only open item is the figure nit.

## [F-001/R] Histogram figure bars rescaled to the density's bin averages
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: histogram() in scripts/figures_exam_mas_i.py no longer hard-codes the bar heights: each bar is now the Gamma(shape 1.9, scale 3.1) density's average over its width-2 bin (new helper _bin_mean, composite Simpson), so the bars sit on the overlaid curve and their total area is the density's mass on (0, 20) = 0.990 (the 1% tail beyond 20 is off the axis); the bin-width brace was raised to y = 0.020 so the curve no longer runs through it. Regenerated Media/Figures/Histogram.svg only (generate_concept_figures.py --only Histogram). Checked: read the bar rects back out of the SVG (base 348 px, 252 px = 0.135) -> heights 0.0789, 0.1216, 0.1025, 0.0732, 0.0483, 0.0304, 0.0186, 0.0111, 0.0065, 0.0038, area 0.990, within 3e-6 of an independent 20,000-point midpoint integration of the Gamma density per bin; rendered the SVG in headless Chromium and confirmed the bars meet the curve. NIST e-Handbook §1.3.3.14 (area under a density-scale histogram is one) as cited in F-001. scripts/test_figure_kit.py: 11 tests OK.

## [F-002] Symmetry on the log scale does not make the original variable strongly skewed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Reading the shape of a histogram', last sentence, and the answer to the 2,000 claims example
- claim: A distribution that is roughly symmetric on the log scale, as a lognormal is, is strongly right-skewed on the original scale, so the histogram of the claim amounts has a tall bar near zero and a long right tail.
- evidence: A lognormal is always right-skewed, but how strongly depends on sigma, the standard deviation of the logarithm. Siegrist, 'The Lognormal Distribution', gives the skewness as (e^(sigma^2) + 2) sqrt(e^(sigma^2) - 1). That is 0.30 for sigma = 0.1, 1.75 for 0.5 and 6.18 for 1. For a small sigma the histogram is close to symmetric, with its peak well away from zero: at sigma = 0.1 the mode is 99% of the median. The example gives no spread for the logarithms, so the tall bar near zero does not follow.
- source_rank: 3
- proposed_action: Say right-skewed, more strongly the more the logarithms vary, and give the example a standard deviation for the logarithms, such as 1.5.
- applied: false
- fingerprint: d0ba023cf8ef

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: count and density scales and total area 1 against NIST and R; shape and modes against NIST; Tweedie against Larsen; examples recomputed first: 180/(500 x 2) = 0.18, area 0.36; areas 0.36 + 0.28 + 0.24 + 0.12 = 1, 0.52 x 500 = 260; skewness of the lognormal computed for several sigmas; rendered figure's bars have a total area of about 1 and match 0.18 and 0.36; wiki-links resolve; math delimiters balanced
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram', bins, count and density scales, area one, centre, spread, skewness, outliers, multiple modes (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:32018a88788f0dcb415f507702f6e1a2968edfdc83db64cb2be7ac7657de13b3 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; R Documentation, graphics::hist, density scale has a total area of one; unequal bins should not be drawn as raw counts, sha256:5da41391851aee0ce0edf9e6dadecb1ffafa60fc272ab7473b318783d827d1f3 — https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html; Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2: QQ and box plots built on order statistics; variance power 2 for the Gamma; Tweedie for zeros combined with continuous positive values, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', quartile box holding the middle 50%, fences at 1.5 IQ, whisker to the largest point inside the fence, comparison of groups (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:ff27a8ad386e9b8c5dedf7cfacb037ccaa3e5666c05a76cdf3ceca12dcb99e2d — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm; NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 'Scatter Plot', relationship between two variables; variation in Y changing with X (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:79bb72ae1b764ef17d97ded9ebde29385ab45132eda9e37ed7399d01d631d60d — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm; Siegrist, Random (randomservices.org), Ch.4 'The Lognormal Distribution', skewness formula; always positively skewed, sha256:cec8c0b516a0fcc03bb953f82c186e3faa8ec2eee2479caf48df2850bfe2c51c — https://www.randomservices.org/random/special/LogNormal.html; Frees et al., Loss Data Analytics, Ch.4, Figure 4.4: histogram of the logarithms of property claims, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.10, §10.3: histogram for a numerical variable, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 9 (box, univariate, histograms), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: The formulas, both numerical examples and the figure agree with the sources. One minor issue open: strong skewness does not follow from a symmetric histogram of logarithms. The advice to use a bar chart for a count follows from the bins not lining up with whole numbers, and was not found word for word in a source. Medium because the definitions rest on rank 3 sources. The Smile documentation cited before is dropped with the bin-count rules it supported.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now says it gives the number of values in the range. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: NIST/SEMATECH e-Handbook, Histogram, normalised counts, sha256:6f879d6363380094831489a00cb915041b36063589c0e5d1a553ad6c818823be — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; R manual, hist, probability densities, sha256:5da41391851aee0ce0edf9e6dadecb1ffafa60fc272ab7473b318783d827d1f3 — https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html
- note: The claims that did not change stand on the earlier passes in this log.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The page now says right-skewed, more strongly the more the logarithms vary, and the example gives a standard deviation of 1.5. Siegrist's formula, (e^(σ²) + 2)√(e^(σ²) - 1), gives a skewness of 33.5 there.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page. Density-scale height, total area 1 and what the shape shows against NIST and R; gamma and lognormal losses against Loss Data Analytics; Tweedie for zeros with positive values against Larsen; spread by group and wedge shapes against NIST. The reordered number-in-range formula is the same product as before and inverts the height formula. Recomputed: 0.18, area 0.36; areas sum to 1; 0.52 × 500 = 260. Lognormal skewness computed for four values of σ. At σ = 1.5 it is 33.5, and the mode is about a tenth of the median, so the example's tall bar near zero and long right tail follow.
- sources_checked: 1.3.3.14. Histogram, §1.3.3.14, count over n times class width, area one, skewness and modes, sha256:f2e85c889adaa83fd855d07e91084090db699c3dc60b95c4353ae11d37b02542 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm; R: Histograms, density scale has a total area of one, sha256:5da41391851aee0ce0edf9e6dadecb1ffafa60fc272ab7473b318783d827d1f3 — https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html; CAS_Study_Note_GLM_06_26_2016 VRP_ml_07_06_2016, Larsen, pp.1-2, box plots and Tweedie, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; Chapter 3 Modeling Loss Severity | Loss Data Analytics, Ch.3, gamma and lognormal losses, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html; 1.3.3.7. Box Plot, §1.3.3.7, comparing groups, sha256:1e8dab5b34dfe8e9da830e601379539a410f2a0d5d09cd83a0b274f9cff764ce — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm; 1.3.3.26. Scatter Plot, §1.3.3.26, variation in Y changing with X, sha256:fef0497b49cec8406443256631c9643d28b5b9e087c8ea9442b3ceb052da6e97 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm; The Lognormal Distribution, skewness formula, sha256:cec8c0b516a0fcc03bb953f82c186e3faa8ec2eee2479caf48df2850bfe2c51c — https://www.randomservices.org/random/special/LogNormal.html
- note: F-002 is corrected: the skewness now depends on how much the logarithms vary, and the example gives a standard deviation of 1.5. Both boxed formulas agree with the sources.
