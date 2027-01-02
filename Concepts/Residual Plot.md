---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:afafbc058c054d48a81543337621310f1aa457b8008dcb69f5257fc51b5665c7
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy; MAS-I reading), §3.3.3, printed pp.92-99 (PDF pp.102-109: residual plots, U-shape, funnel, outliers, missing predictor), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Shalizi, CMU 36-401 Modern Regression (Fall 2015), Lecture 20 'Outliers and Influential Points', §3 eq. 29, PDF p.12 (standardized residual; flat with constant variance when plotted), sha256:9c64986b7180e09c42899a5c904b88db69c16c1b7a7f099b7cc14834f30ad850 — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/20/lecture-20.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §6.3-6.3.1, printed pp.67-68 (PDF pp.77-78), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "statsmodels 0.15 documentation, GLMResults.resid_pearson: (endog - mu)/sqrt(VAR(mu)), VAR the distribution-specific variance function, sha256:a88ec9a98794d3c906c89c6c4b33107e34c78c23e4dc287d3caba054520a9882 — https://www.statsmodels.org/stable/generated/statsmodels.genmod.generalized_linear_model.GLMResults.resid_pearson.html"
    - "Larsen, 'Generalized Linear Models' (CAS Study Note, rev. 6/29/2016; MAS-I reading), p.1 (QQ plots) and p.2 (Var[Y] = a E(Y)^p, gamma p = 2), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "Mack, Measuring the Variability of Chain Ladder Reserve Estimates (CAS Forum, Spring 1994), §5, printed pp.121-125 (PDF pp.21-25: variance assumption (5), weighted residuals, Plots 0, 1 and 2), sha256:f20a3d7ff26247fb26839073418b918b9823e6908829f9ae8f889f636e1a9da5 — https://www.casact.org/sites/default/files/2021-03/7_Mack_1994.pdf"
    - "CAS Exam 7 Spring 2015, Q3 sample answers and examiners' report, PDF pp.40-41 (weighted residual; decreasing trend with claim size violates the variance assumption), sha256:b3ff9352d93b7aeaa7ffe531de52bc928e635bd72fae89247fb310580c99a568 — https://www.casact.org/sites/default/files/2021-03/15-7.pdf"
    - "Shapland, Using the ODP Bootstrap Model: A Practitioner's Guide (CAS Monograph 4, 2016), §5.1-5.2, printed pp.32-35 (PDF pp.40-43), sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf"
    - "CAS Exam 7 Spring 2016, Q13 sample answers and examiner's report, PDF pp.68-69 (residual plots; features that call for a model adjustment, including the 45 degree line), sha256:e07f38dd81edc9715ef2528c1861e75c609c85b598b51b723d665cf63b745b84 — https://www.casact.org/sites/default/files/2021-03/16-7.pdf"
    - "R source, stats package, glm.R, residuals.glm, lines 920-924 (Pearson residual = (y - mu) sqrt(wts) / sqrt(variance(mu)), so the form without weights holds when every prior weight is 1), sha256:e55eae58b8146662bfe2e16728c4358af19a012f903641254a36cdb840bd5300 — https://raw.githubusercontent.com/wch/r-source/trunk/src/library/stats/R/glm.R"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Residual Plot.md
---

![[Media/Figures/Residual_Plot.svg|340]]

A **Residual Plot** is a graph of a fitted model's [[Residual|residuals]] against the [[Fitted Values|fitted values]], a predictor, or another variable, used to check the model's assumptions. The residual of observation $i$ is

> $$e_i = y_i - \hat{y}_i$$

- $y_i$ is the observed response, and $\hat{y}_i$ is its fitted value.

The standardized residual divides the residual by its estimated standard deviation:

> $$r_i = \frac{e_i}{\hat{\sigma}\sqrt{1 - h_{ii}}}$$

- $\hat{\sigma}$ is the estimate of the error standard deviation.
- $h_{ii}$ is the leverage of observation $i$, from the [[Hat Matrix|hat matrix]].

If the model is right, the residuals scatter randomly in a band of constant width centred on zero. A pattern in the plot shows which assumption fails:

| Pattern | Meaning |
| --- | --- |
| A random band centred on zero, with constant spread | The mean structure and the variance are adequate |
| Curvature | The predictor's effect is nonlinear, and a term such as a quadratic is needed |
| A trend, or residuals systematically positive in one region | A predictor is missing or wrongly specified |
| A spread that grows or shrinks across the plot (a fan) | [[Heteroscedasticity]]: the variance is not constant |
| Isolated points far from zero | [[Outlier|Outliers]] |

> [!example]- What does this show, and what model would remove it? {Example}
> A linear regression of claim severity on vehicle value is fitted. The residuals plotted against the fitted values spread out in a fan as the fitted values increase.
>
> > [!answer]-
> > - A spread that grows with the fitted value shows that the variance of severity increases with its mean.
> > - The constant-variance assumption of the linear regression fails.
> > - A [[Gamma]] GLM with a log link assumes a variance proportional to the square of the mean, which fits this pattern.

## Residuals of a generalized linear model

The raw residuals of a [[Generalized Linear Model|GLM]] have a spread that depends on the mean, so a GLM's residual plot uses residuals scaled by the [[Variance Function|variance function]] $V(\mu)$. The Pearson residual is

> $$
> \begin{aligned}
> & r_i^P = \frac{y_i - \hat{\mu}_i}{\sqrt{V(\hat{\mu}_i)}} \\
> & \text{for prior weights of 1}
> \end{aligned}
> $$

- $\hat{\mu}_i$ is the fitted mean of observation $i$.

The [[Deviance Residual|deviance residual]] is the signed square root of the observation's contribution to the deviance. When the variance function is right, the [[Pearson Residual|Pearson residuals]] and the deviance residuals have a roughly constant spread.

## Residuals of a chain-ladder model

[[Mack Chain Ladder Model|Mack's chain-ladder model]] assumes that the variance of the next cumulative loss is proportional to the current cumulative loss. For accident year $i$ at development age $k$, the weighted residual is

> $$\frac{C_{i,k+1} - f_k\, C_{i,k}}{\sqrt{C_{i,k}}}$$

- $C_{i,k}$ is the cumulative loss of accident year $i$ at age $k$.
- $f_k$ is the age-to-age factor from age $k$ to age $k + 1$.
- Under a constant variance, the residual is $C_{i,k+1} - f_k\, C_{i,k}$, with no division.

The weighted residuals are plotted against $C_{i,k}$, the cumulative loss at the earlier age. Residuals scattered randomly around zero with no trend and no change in spread support the variance assumption and the linear development. A trend, such as residuals decreasing with claim size, or a fan shows that the assumption fails.

> [!example]- What is its weighted residual? {Example}
> An accident year has a cumulative loss of 1,000 at age 12 and 1,250 at age 24, and the age-to-age factor from 12 to 24 is 1.20.
>
> > [!answer]-
> > - The fitted loss at age 24 is $1.20 \times 1{,}000 = 1{,}200$.
> > - The residual is $1{,}250 - 1{,}200 = 50$.
> > - The weighted residual is $50/\sqrt{1{,}000} = 1.58$.

## Residuals of a bootstrap reserving model

The [[ODP Bootstrap Model|ODP bootstrap model]] assumes that its standardized residuals are independent and identically distributed, with a constant variance. The residuals are plotted against development period, accident year, calendar period and the size of the predicted incremental loss, and a normality plot is drawn. Heteroscedasticity shows as a spread, or a variance computed from the residuals, that differs materially between development periods. A trend in any plot, such as residuals drifting away from zero across calendar periods, or residuals on the normality plot that stray from the straight 45-degree line, shows that the model needs adjusting.

> [!trap] Reading only the residuals against the fitted values
> A model can show a random band against the fitted values and still be wrong for one predictor. Plot the residuals against each predictor too, and in a reserving model against accident year, development period and calendar period.
