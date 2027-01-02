---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:299f8fadf6520268fc894ad33936b891bbb34c94f69d9824a5fe45017d894078
  sources:
    - "1.3.3.14. Histogram, §1.3.3.14, count over n times class width, area one, skewness and modes, sha256:f2e85c889adaa83fd855d07e91084090db699c3dc60b95c4353ae11d37b02542 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm"
    - "R: Histograms, density scale has a total area of one, sha256:5da41391851aee0ce0edf9e6dadecb1ffafa60fc272ab7473b318783d827d1f3 — https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html"
    - "CAS_Study_Note_GLM_06_26_2016 VRP_ml_07_06_2016, Larsen, pp.1-2, box plots and Tweedie, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "Chapter 3 Modeling Loss Severity | Loss Data Analytics, Ch.3, gamma and lognormal losses, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "1.3.3.7. Box Plot, §1.3.3.7, comparing groups, sha256:1e8dab5b34dfe8e9da830e601379539a410f2a0d5d09cd83a0b274f9cff764ce — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm"
    - "1.3.3.26. Scatter Plot, §1.3.3.26, variation in Y changing with X, sha256:fef0497b49cec8406443256631c9643d28b5b9e087c8ea9442b3ceb052da6e97 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm"
    - "The Lognormal Distribution, skewness formula, sha256:cec8c0b516a0fcc03bb953f82c186e3faa8ec2eee2479caf48df2850bfe2c51c — https://www.randomservices.org/random/special/LogNormal.html"
  open_findings: 0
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

> $$\text{Number in the range} = n \sum_{j} w_j\,\text{height}_j$$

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

For a heavily right-skewed positive variable, a histogram of the logarithm spreads out the bulk of the data so that the shape is visible. A distribution that is roughly symmetric on the log scale, as a lognormal is, is right-skewed on the original scale, and more strongly the more the logarithms vary.

> [!example]- What does the histogram of the claim amounts themselves look like? {Example}
> A histogram of the logarithm of 2,000 claim amounts is roughly symmetric, with a single hump and a standard deviation of 1.5.
>
> > [!answer]-
> > - A variable whose logarithm is symmetric behaves like a lognormal variable.
> > - With a standard deviation of 1.5 for the logarithms, a lognormal distribution is strongly right-skewed.
> > - The histogram of the claim amounts has a tall bar near zero and a long right tail.

## Histogram of a discrete variable

A histogram groups a continuous variable into bins. For a discrete variable, such as a claim count, bins that do not align with the integer values leave empty bins, and the picture depends on where the bin edges fall. A bar chart with one bar per value is the plot for a discrete variable.

> [!trap] Reading bar heights as proportions
> On the density scale, a bar's height is not the proportion of observations in its bin. Multiply each height by its bin's width, which matters most when the bins have different widths.
