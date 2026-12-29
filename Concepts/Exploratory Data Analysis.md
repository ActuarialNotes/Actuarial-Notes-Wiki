---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:6887ca717b8e91f46509292f356bfbdf0ba4d3020fdc995e390f31564c305353
  sources:
    - "Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.10, §10.1 (iterative cycle, data quality), §10.3 (variation, bar charts and histograms, zeros standing in for missing values), §10.5 (side-by-side boxplots, scatterplots), §10.6 (chance, other variables, subgroups), sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html"
    - "Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.3, §3.6: include a count with any aggregation; summaries of small groups vary more, sha256:4cd855c814236138a07397300c3ea8cb73d193e42c05d1a83f578487fe7ef821 — https://r4ds.hadley.nz/data-transform.html"
    - "Wickham & Grolemund, R for Data Science (1st ed.), §22.1 'Hypothesis generation vs. hypothesis confirmation', exploration must not be sold as confirmation; confirming needs data independent of the data that raised the hypothesis; models are also a tool for exploration, sha256:4cc10805f8e81e92fed30920c1451420ea7aff7dd0ea35d316a4dade61dfc287 — https://r4ds.had.co.nz/model-intro.html"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.1.1 'What is EDA?', goals and mostly graphical techniques (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:368e202f9daa06423c0ccc109e2490ccba1c891f2e5ce541b2ec2af030c43fcc — https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.1.2 'How does EDA differ from classical data analysis?', analysis comes before the model (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:0f306a12d747a8992e716127c611404fe70f6b6136ddfa9e5ed58d046e614098 — https://www.itl.nist.gov/div898/handbook/eda/section1/eda12.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.1.4 'What are the EDA goals?', insight into the data set and its structure (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:c06df7d5601a0e6ce33e8a232d369eeb2a6246b14ade8484b648e9304ba03442 — https://www.itl.nist.gov/div898/handbook/eda/section1/eda14.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.7 'Box Plot', quartile box holding the middle 50%, fences at 1.5 IQ, whisker to the largest point inside the fence, comparison of groups (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:ff27a8ad386e9b8c5dedf7cfacb037ccaa3e5666c05a76cdf3ceca12dcb99e2d — https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 'Scatter Plot', relationship between two variables; variation in Y changing with X (fetched 2026-12-29; NIST pages carry a per-request token, so the hash differs per fetch), sha256:79bb72ae1b764ef17d97ded9ebde29385ab45132eda9e37ed7399d01d631d60d — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed., §3.3.3 p.102 (PDF p.112): a correlation matrix finds highly correlated pairs and can miss collinearity among three or more variables, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Frees et al., Loss Data Analytics, Ch.3, §3.1 and the lognormal section: right skewness, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 9 (box, univariate, histograms), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Exploratory Data Analysis.md
---

![[Media/Figures/Exploratory_Data_Analysis.svg|340]]

**Exploratory Data Analysis** (EDA) is the initial investigation of a data set through summaries and plots, made before any model is built, to find its patterns and problems and to generate questions about it. Its purpose is to form hypotheses, not to confirm conclusions. An exploration proceeds in four steps:

1. Examine the variation within each variable: its typical, rare and unusual values. Plot the distribution of each variable, with a [[Histogram|histogram]] for a numeric field and a bar chart for a categorical field, and check whether the values meet expectations.
2. Examine the covariation between variables: whether two or more tend to vary together.
3. Treat each pattern found as a question to check, not as a conclusion.
4. Fit a model only after the exploration has shown the data's shape and problems.

Examining each variable's distribution doubles as a [[Data Quality|data quality]] check. An impossible value, a zero standing in for a missing value or a duplicated record is found by looking at the data before anything is built on it.

> [!example]- What should the first round of exploration look at? {Example}
> An analyst receives a claims file with paid amount, accident date, report date, vehicle class and driver age, and is asked to build a severity model.
>
> > [!answer]-
> > - A histogram of paid amounts, and of their logarithm, shows the shape of severity.
> > - A bar chart of claims by vehicle class shows which classes have little data.
> > - Checking the values finds problems: a report date before its accident date, a driver aged 0, or a duplicated claim.
> > - Box plots of paid amount by vehicle class and a scatter plot against driver age then show the covariation.
> > - The model is fitted only after these checks.

## Variation within a variable

The plot of a single variable depends on its [[Data Types|data type]]. A [[Histogram|histogram]] shows the shape of a numeric variable's distribution. For a heavily right-skewed positive variable, such as claim severity, a histogram of the logarithm spreads out the bulk of the data so that the shape is visible. A bar chart shows how often each level of a categorical variable occurs. A [[Box Plot|box plot]] displays a variable's median, first and third quartiles, and outliers.

## Covariation between variables

Side-by-side box plots, one for each level of a categorical variable, compare a numeric variable such as severity across the levels. Levels with nearly identical boxes and medians can be grouped into a single level of a [[Categorical Predictor|categorical predictor]], while a clearly shifted box suggests a separate level. A [[Scatter Plot|scatter plot]] shows the relationship between two numeric variables. A correlation matrix gives the pairwise [[Correlation|correlations]] among numeric predictors and is used to screen for strongly related, collinear pairs. It captures only linear relationships, and only between pairs.

> [!example]- How should vehicle class enter the model? {Example}
> Side-by-side box plots of severity for four vehicle classes show medians of 3.0, 3.1, 3.2 and 6.8 thousand, with the first three boxes overlapping almost completely.
>
> > [!answer]-
> > - The first three classes have nearly identical boxes and medians, so the data do not distinguish them.
> > - They can be grouped into one level.
> > - The fourth class's box is clearly shifted upward, so it should be a separate level.

## Patterns as hypotheses

A pattern seen in an exploratory plot is a hypothesis, not a conclusion or a rating relativity, and it must be checked before it is acted on. Two checks apply to most patterns:

1. A difference in a group statistic, such as a median, may arise by chance when the group has few observations, so check the group's count.
2. An apparent effect of one variable may be explained by a third variable, such as coverage mix or policy limits, so check whether the pattern holds within subgroups.

> [!example]- What should the analyst conclude? {Example}
> In a box plot of severity by territory, territory 7 has a median twice that of every other territory, but it has only 12 claims.
>
> > [!answer]-
> > - A median of 12 claims can differ by chance, so the difference may not be real.
> > - Territory 7 may also have a different coverage mix or limits, which could explain the difference.
> > - The pattern is a hypothesis to test with more data, or within subgroups, not a relativity to price.

> [!trap] Treating an exploratory pattern as a conclusion
> A plot made while exploring shows where to look, not what is true. A pattern resting on a few records, or one that disappears within subgroups, was not a real effect of the variable.
