---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:85896b608ea19dc65cb43ca2fb2afdbd33bd3361174e46283dd6874893591151
  sources:
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram', bins, count and density scales, area one, centre, spread, skewness, outliers, multiple modes (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:32018a88788f0dcb415f507702f6e1a2968edfdc83db64cb2be7ac7657de13b3 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm"
    - "R Documentation, graphics::hist, density scale has a total area of one; unequal bins should not be drawn as raw counts, sha256:5da41391851aee0ce0edf9e6dadecb1ffafa60fc272ab7473b318783d827d1f3 — https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2: QQ and box plots built on order statistics; variance power 2 for the Gamma; Tweedie for zeros combined with continuous positive values, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', quartile box holding the middle 50%, fences at 1.5 IQ, whisker to the largest point inside the fence, comparison of groups (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:ff27a8ad386e9b8c5dedf7cfacb037ccaa3e5666c05a76cdf3ceca12dcb99e2d — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 'Scatter Plot', relationship between two variables; variation in Y changing with X (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:79bb72ae1b764ef17d97ded9ebde29385ab45132eda9e37ed7399d01d631d60d — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm"
    - "Siegrist, Random (randomservices.org), Ch.4 'The Lognormal Distribution', skewness formula; always positively skewed, sha256:cec8c0b516a0fcc03bb953f82c186e3faa8ec2eee2479caf48df2850bfe2c51c — https://www.randomservices.org/random/special/LogNormal.html"
    - "Frees et al., Loss Data Analytics, Ch.4, Figure 4.4: histogram of the logarithms of property claims, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.10, §10.3: histogram for a numerical variable, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 9 (box, univariate, histograms), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Histogram.md
---

![[Media/Figures/Histogram.svg|340]]

A **Histogram** is a plot of a single continuous variable's distribution, in which the range is cut into bins and a bar is drawn over each bin. On the density scale, the area of each bar is the proportion of the $n$ observations in its bin, so the height of the bar over bin $j$ is

> $$\text{height}_j = \frac{n_j}{n\, w_j}$$

- $n_j$ is the number of observations in bin $j$.
- $w_j$ is the width of bin $j$.

The total area of all the bars is 1, so a density-scale histogram estimates the [[Probability Density Function (PDF)|probability density function]]. On the count scale, the height of each bar is simply $n_j$.

> [!example]- What is the density-scale height of its bar? {Example}
> A histogram of 500 claim amounts, in thousands, has a first bin from 0 to 2 that holds 180 claims.
>
> > [!answer]-
> > - The bin width is $w_1 = 2$.
> > - The height is $\frac{180}{500 \times 2} = 0.18$.
> > - The bar's area, $0.18 \times 2 = 0.36$, is the proportion of claims in the bin.

## Number of observations in a range

On the density scale, the proportion of observations in a range of whole bins is the sum of the bars' areas. The number of observations in the range is

> $$n \sum_{j} \text{height}_j \times w_j$$

- The sum is over the bins in the range.

> [!example]- How many claims are at least 2 but less than 8? {Example}
> A density-scale histogram of 500 claim amounts, in thousands, has bins 0 to 2, 2 to 4, 4 to 8 and 8 to 16, with heights 0.18, 0.14, 0.06 and 0.015.
>
> > [!answer]-
> > - The areas sum to $0.36 + 0.28 + 0.24 + 0.12 = 1$, as they must.
> > - The bins from 2 to 8 have areas $0.14 \times 2 = 0.28$ and $0.06 \times 4 = 0.24$.
> > - The proportion of claims in the range is $0.28 + 0.24 = 0.52$.
> > - The number of claims is $0.52 \times 500 = 260$.

## Reading the shape of a histogram

A histogram shows a variable's range, its skewness and any second mode. These guide the choice of a model's distribution: a long right tail with no left tail points to a [[Gamma]] or [[Lognormal Distribution|lognormal]] severity, and a spike at zero with a right-skewed remainder points to a [[Tweedie Distribution|Tweedie]] response. How the variance changes with the mean is read from other plots, such as box plots by group, whose spread grows with the median, or a scatter plot that widens into a wedge.

For a heavily right-skewed positive variable, a histogram of the logarithm spreads out the bulk of the data so that the shape is visible. A distribution that is roughly symmetric on the log scale, as a lognormal is, is strongly right-skewed on the original scale.

> [!example]- What does the histogram of the claim amounts themselves look like? {Example}
> A histogram of the logarithm of 2,000 claim amounts is roughly symmetric, with a single hump.
>
> > [!answer]-
> > - A variable whose logarithm is symmetric behaves like a lognormal variable.
> > - A lognormal distribution is strongly right-skewed.
> > - The histogram of the claim amounts has a tall bar near zero and a long right tail.

## Histogram of a discrete variable

A histogram groups a continuous variable into bins. For a discrete variable, such as a claim count, bins that do not align with the integer values leave empty bins, and the picture depends on where the bin edges fall. A bar chart with one bar per value is the plot for a discrete variable.

> [!trap] Reading bar heights as proportions
> On the density scale, a bar's height is not the proportion of observations in its bin. Multiply each height by its bin's width, which matters most when the bins have different widths.
