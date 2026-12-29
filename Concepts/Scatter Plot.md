---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:41acbe42266231e5c4abb23ced4df15abb254934a8055fe57b3fbd28f8941921
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.1.3 correlation measures linear association, printed p.70 (PDF p.80); §3.3.3 non-constant variance and transforming the response, outliers, high leverage, collinearity and VIF, printed pp.95-102 (PDF pp.105-112), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.3.2 and Fig. 3.7, two parallel lines for a two-level predictor, printed p.90 (PDF p.100), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, Scatter Plot, §1.3.3.26 definition, questions a scatter plot answers, sha256:79bb72ae1b764ef17d97ded9ebde29385ab45132eda9e37ed7399d01d631d60d — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm"
    - "NIST/SEMATECH e-Handbook, Scatter Plot: No Relationship, §1.3.3.26.1 no relationship, sha256:f6e0d65601e2b64251e0da50883be3ed8f28229e5229efbcbe2f0a7a2572320c — https://www.itl.nist.gov/div898/handbook/eda/section3/scatter1.htm"
    - "NIST/SEMATECH e-Handbook, Scatter Plot: Heteroscedastic, §1.3.3.26.9 linear with spread growing in X; weighting or transforming Y, sha256:ee5ee6b1ad24e7ce6dc42cb5a5fc1044421def1b3b230b2a3342ccb604f90fff — https://www.itl.nist.gov/div898/handbook/eda/section3/scatter9.htm"
    - "NIST/SEMATECH e-Handbook, Scatterplot Matrix, §1.3.3.26.11 all pairwise plots, sha256:35035b86e92904e8dc74167b9098e7e038469436bf2f899a321922f63e288b27 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterb.htm"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), Table 1 gamma variance (PDF p.17); §2.4.1 continuous predictors under a log link, logging a predictor (PDF pp.20-21), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Wickham & Grolemund, R for Data Science (1st ed.), §7.5.3 overplotting: transparency, its limit on very large data sets, binning one variable, sha256:020eb0dd0379ac27b4815cf6cd777a7d3791fdaada9d4d87140252d3de3582b9 — https://r4ds.had.co.nz/exploratory-data-analysis.html"
    - "Wickham & Grolemund, R for Data Science (1st ed.), ch. 24, log scale for carat and price, sha256:d34d43da392fa5d7bc71fbf989ae18b826787b2cb62ddd013b1f7e02645e7eec — https://r4ds.had.co.nz/model-building.html"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/Scatter Plot.md
---

![[Media/Figures/Scatter_Plot.svg|340]]

A **Scatter Plot** is a graph of two variables in which each observation is a point at $(x_i, y_i)$. It shows the relationship between the two variables, not how either changes over time, and in [[Exploratory Data Analysis|exploratory data analysis]] it is the first look at how the response depends on a continuous predictor. A [[Histogram|histogram]] of the predictor shows only the predictor's own distribution, so the shape of its relationship with the response is read from the scatter plot.

A scatter plot of the response against a predictor shows:

1. The direction of the relationship, upward or downward.
2. Its form, straight or curved.
3. Its strength, how tightly the points cluster around the trend.
4. Its spread, whether the scatter about the trend is constant or changes with the predictor.
5. Unusual points, such as an [[Outlier|outlier]] or a point far out in $x$.

The patterns it shows lead to these choices in the model:

| Pattern | Meaning | Model choice |
| --- | --- | --- |
| Straight band of constant width | Linear relationship, constant variance | A linear term in a linear regression |
| Curved band of constant width | Nonlinear relationship | A transformation, a polynomial term or banding of the predictor |
| Wedge that widens as the mean rises | Variance grows with the mean | A gamma GLM with a log link, or a transformed response |
| Two parallel bands | A missing categorical predictor | An indicator that shifts the intercept for one group |
| Shapeless cloud | No relationship | The predictor tells nothing about the response |

The sample [[Correlation|correlation]] $r$ summarizes only the linear part of the relationship, so a strong curved relationship can have $r$ near zero. A curved relationship is entered in the model through a transformation of the predictor, [[Polynomial Regression|polynomial regression]] or banding.

> [!example]- Should driver age be dropped from the model? {Example}
> A scatter plot of pure premium against driver age is high for young drivers, lowest around age 45 and rises again past 70. The correlation is $r = -0.04$.
>
> > [!answer]-
> > - The correlation measures only linear association, and a U-shape has almost no linear component, so $r$ near zero does not mean age is unrelated to pure premium.
> > - The plot shows a strong curved relationship.
> > - Driver age should be kept, banded into categories or entered with a quadratic or spline term.

> [!example]- What does the plot show about a linear regression? {Example}
> Claim severity plotted against insured value forms a wedge, narrow at small insured values and wide at large ones.
>
> > [!answer]-
> > - The centre of the wedge is linear, but the spread grows with the mean.
> > - The constant-variance assumption of ordinary least squares fails.
> > - A [[Gamma|gamma]] [[Generalized Linear Model|GLM]] with a log link, whose variance is proportional to the square of the mean, fits this pattern.

## High-leverage points

A point whose predictor value is far from the others has high [[Hat Matrix#Leverage|leverage]]. It pulls the least squares line toward itself, so its residual can be small, and with few observations it can dominate both the fitted slope and the correlation. A high-leverage point should be investigated, for a data error or a different kind of risk, before it is allowed to drive the fit. It should not be removed only for being extreme.

> [!example]- What should the analyst do? {Example}
> Four points show no trend, and a fifth point lies far to the right and high. The correlation of all five is 0.90.
>
> > [!answer]-
> > - The fifth point has high leverage, so the correlation and the slope may rest on it alone.
> > - Recomputing without it shows whether the relationship holds in the rest of the data.
> > - The point is checked for a data error or a different kind of risk before the model is allowed to depend on it.

## Scatter plot matrix

A scatter plot matrix shows a scatter plot for every pair of variables. Among the predictors, it screens for pairs that are strongly related, as a correlation matrix does. Both show only pairs, so they can miss [[Multicollinearity|multicollinearity]] among three or more predictors, which the variance inflation factor detects.

## Overplotting

When many points overlap, the plot becomes a solid mass that shows nothing. Plotting on a log scale, making the points transparent so that dense regions appear darker, or binning the predictor and plotting the group means of the response all restore the pattern. Transparency suits smaller data sets, and binning suits very large ones.
