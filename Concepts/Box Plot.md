---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:3778cb4a5fd7d2bd8aa0e7ad657958ba8cfc6eaeb12926136450633830fefec7
  sources:
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', quartile box holding the middle 50%, fences at 1.5 IQ, whisker to the largest point inside the fence, comparison of groups (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:ff27a8ad386e9b8c5dedf7cfacb037ccaa3e5666c05a76cdf3ceca12dcb99e2d — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §7.1.6 'What are outliers in the data?', IQ = Q3 - Q1, inner and outer fences, mild and extreme outliers (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:eebabe415a26c7f7df66cc81b6148b55c710579dc67f068de36660406114f006 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm"
    - "Siegrist, Random (randomservices.org), Ch.5 'Order Statistics', IQR, fences, potential outliers, five-number summary, boxplot, 'lots of alternatives' for sample quantiles, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "OpenStax, Introductory Statistics 2e, §2.3, quartiles as the medians of the lower and upper halves (Example 2.13 with n = 13 leaves the median out of both halves); 1.5 IQR rule, sha256:78661164e69dc1324bd13831e0eea25f8c1e93ca0c5080edeb33ebc4ad52e611 — https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data"
    - "R Documentation, grDevices::boxplot.stats, whiskers to the most extreme point within coef = 1.5 box lengths; hinges and quartiles can differ, sha256:9defd9f742120d3015f0c2f011bcfd54e143a8858128f9e0c02b516057f672cd — https://stat.ethz.ch/R-manual/R-devel/library/grDevices/html/boxplot.stats.html"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram', bins, count and density scales, area one, centre, spread, skewness, outliers, multiple modes (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:32018a88788f0dcb415f507702f6e1a2968edfdc83db64cb2be7ac7657de13b3 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2: QQ and box plots built on order statistics; variance power 2 for the Gamma; Tweedie for zeros combined with continuous positive values, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 9 (box, univariate, histograms), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Box Plot.md
---

![[Media/Figures/Box_Plot.svg|340]]

A **Box Plot** (box-and-whisker plot) is a plot that summarizes a sample's distribution by its [[Median|median]], its first quartile $Q_1$ and third quartile $Q_3$, and its outliers. The box runs from $Q_1$ to $Q_3$ and holds the middle half of the data, with a line at the median. The interquartile range is

> $$\text{IQR} = Q_3 - Q_1$$

The lower and upper fences are

> $$Q_1 - 1.5\,\text{IQR} \quad \text{and} \quad Q_3 + 1.5\,\text{IQR}$$

An observation outside a fence, more than $1.5\,\text{IQR}$ beyond the box, is an outlier. Each whisker extends to the most extreme observation that is not an outlier, so it ends at a data value, not at the fence. Each outlier is plotted individually beyond the whiskers.

The quartiles are found here by the median of halves. Order the $n$ observations and find the median. $Q_1$ is the median of the values below the median, and $Q_3$ is the median of the values above it. When $n$ is odd, the median itself is left out of both halves. Software uses several other quartile definitions, which can give slightly different quartiles and fences.

> [!example]- What are the quartiles, the fences and the outliers of their box plot? {Example}
> Eleven claim amounts, in thousands, are 2, 3, 4, 5, 6, 7, 8, 9, 11, 14 and 40.
>
> > [!answer]-
> > - With $n = 11$, the median is the 6th value, 7.
> > - The lower half is 2, 3, 4, 5, 6, so $Q_1 = 4$. The upper half is 8, 9, 11, 14, 40, so $Q_3 = 11$.
> > - $\text{IQR} = 11 - 4 = 7$, so the fences are $4 - 10.5 = -6.5$ and $11 + 10.5 = 21.5$.
> > - 40 is above 21.5, so it is the one outlier, and the upper whisker ends at 14.

## Comparing groups with side-by-side box plots

Side-by-side box plots, one for each level of a [[Categorical Predictor|categorical predictor]], compare the response's median, spread and outliers across the levels. They show whether the response differs by level:

1. The location of a box, its median and its position, is the evidence for a difference in the mean. Levels with nearly identical boxes and medians can be grouped into one level, while a clearly shifted box suggests a separate level.
2. Skewness shows as asymmetry within a box plot, such as an upper whisker and upper half of the box longer than the lower ones. Shorter whiskers indicate a smaller scale, not skewness.
3. A few outliers are individual extreme observations, so they are weak evidence that a level's typical response differs.
4. For a [[Gamma]] severity response, the standard deviation grows with the mean, so levels with larger medians also show larger spreads.

> [!example]- What do they show? {Example}
> Box plots of severity for three vehicle classes have medians of 3.1, 3.3 and 6.8 thousand. The first two boxes overlap almost completely, and the third is higher and wider, with a few high outliers.
>
> > [!answer]-
> > - The first two classes have nearly the same box and median, so they can be grouped into one level.
> > - The third class's box is clearly shifted upward, so it needs its own level.
> > - Its wider box is consistent with a Gamma response, whose spread grows with its mean.

## What a box plot does not show

A box plot reduces a sample to a few numbers, so it hides some features of the data:

1. It cannot show two humps, because a unimodal and a bimodal sample can have the same quartiles.
2. It does not show how many observations share a value, because repeated identical values are drawn as one point. A pile-up at one value is revealed by a [[Histogram|histogram]].
3. It discards time order, so it cannot show a change at a point in time.

> [!trap] Ending the whisker at the fence
> The fence is a cut-off, not a data value. The whisker stops at the most extreme observation inside the fence, which in the example is 14, not 21.5.
