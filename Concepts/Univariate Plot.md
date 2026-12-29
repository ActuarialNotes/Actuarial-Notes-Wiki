---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:8e37b5a6da0c4d19bc5dcd733530091ddc52140cf77c015c2aa43e7e18e0df20
  sources:
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.14 'Histogram', bins, count and density scales, area one, centre, spread, skewness, outliers, multiple modes (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:32018a88788f0dcb415f507702f6e1a2968edfdc83db64cb2be7ac7657de13b3 — https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', quartile box holding the middle 50%, fences at 1.5 IQ, whisker to the largest point inside the fence, comparison of groups (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:ff27a8ad386e9b8c5dedf7cfacb037ccaa3e5666c05a76cdf3ceca12dcb99e2d — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm"
    - "Siegrist, Random (randomservices.org), Ch.5 'Order Statistics', IQR, fences, potential outliers, five-number summary, boxplot, 'lots of alternatives' for sample quantiles, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2: QQ and box plots built on order statistics; variance power 2 for the Gamma; Tweedie for zeros combined with continuous positive values, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.10, §10.3: distribution of one variable; data errors found by looking; bar charts and histograms; §10.5 covariation needs a plot of two variables, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html"
    - "Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.3, §3.6: include a count with any aggregation; summaries of small groups vary more, sha256:4cd855c814236138a07397300c3ea8cb73d193e42c05d1a83f578487fe7ef821 — https://r4ds.hadley.nz/data-transform.html"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed., §3.1.2 p.66 (PDF p.76): standard errors fall as the number of observations grows, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 9 (box, univariate, histograms), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Univariate Plot.md
---

![[Media/Figures/Univariate_Plot.svg|340]]

A **Univariate Plot** is a plot of the distribution of one variable, its centre, spread, shape and outliers, without reference to any other variable. Plotting the distribution of each variable is the first step of [[Exploratory Data Analysis|exploratory data analysis]], and it doubles as a data quality check that reveals errors before anything is built on the data. The univariate plot depends on the variable's [[Data Types|data type]]:

| Plot | Data type | Shows |
| --- | --- | --- |
| Histogram | Continuous | The shape of the distribution, including skewness and a second mode |
| Box plot | Continuous | The median, the quartiles and the outliers |
| Bar chart with one bar per value | Discrete count | How often each value occurs, including the share of zeros and the shape of the tail |
| Bar chart of counts or exposure by level | Categorical | Levels with little data |
| QQ plot | Continuous | Whether the variable follows an assumed distribution |

The [[Histogram]], the [[Box Plot|box plot]] and the [[QQ Plot|QQ plot]] each have their own page.

> [!example]- Which univariate plot suits each variable? {Example}
> A data set has claim count per policy (an integer, mostly zero), claim severity (positive and right-skewed) and territory (12 levels).
>
> > [!answer]-
> > - Claim count is a discrete count, so a bar chart with one bar per value shows the share of zeros and the tail.
> > - Severity is continuous and right-skewed, so a histogram of its logarithm shows its shape, and a box plot shows its outliers.
> > - Territory is categorical, so a bar chart of exposure by territory shows which territories have little data.

## Bar chart of exposure by level

A bar chart of exposure by level is the univariate plot of a [[Categorical Predictor|categorical predictor]]. A level with few observations has an imprecisely estimated coefficient, with a large standard error. An apparent difference at such a level should be confirmed, or given [[Credibility|credibility]] weight, before it is fully priced.

> [!example]- Should that relativity be priced in full? {Example}
> A bar chart of exposure by territory shows that territory 12 has 40 car-years, against several thousand in each other territory. A frequency model gives territory 12 the highest relativity.
>
> > [!answer]-
> > - Territory 12 has very little exposure, so its coefficient has a large standard error.
> > - Its high relativity may be chance.
> > - It should be confirmed with more data, or credibility-weighted toward the overall level, before it is priced in full.

## What a univariate plot cannot show

A univariate plot shows one variable at a time, so it cannot show:

1. A relationship with the response, which needs a [[Scatter Plot|scatter plot]] or side-by-side box plots.
2. Differences between groups, because a single histogram of pooled data shows the overall distribution and hides them.
3. A change over time, because a box plot or a histogram discards the time order.
4. In a box plot, how many observations share a value, because repeated identical values are drawn as one point. A pile-up at one value is revealed by a histogram.

> [!trap] Drawing a histogram of a count
> A histogram of a count that is mostly zero shows one tall bar, and bins that do not align with the integers leave gaps. A bar chart with one bar per value is the univariate plot of a count.
