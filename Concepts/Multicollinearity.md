---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:465d5983b5e95c4113d56c0ff506b6c0587a5b77caafb660f9e41b341c9d2e7b
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 item 6 pp.99-103 (PDF 109-113): collinearity, inflated standard errors, VIF formula, minimum 1, rule of 5 or 10, correlation matrix, drop or combine; backward selection p.79 (PDF 89: one variable at a time, refitting), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Shalizi, CMU 36-401 Lecture 17 'Multicollinearity' (Fall 2015), §1 p.2, §1.2-1.3 p.3 (pairs plot; three or more variables), §2 eqs.(5)-(6) p.5 and §2.1 p.6 (variance under no collinearity σ²/(n s²), VIF the ratio, 1/(1 − R²)), sha256:d8115efaaad92aacf470b4ba842b184c2906aba30816c4f6ae2a13b8c1327380 — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/lecture-17.pdf"
    - "Huang, STAT 224 (U. Chicago) Lecture 18 'Multicollinearity', slides 2-12: no unique estimates under exact dependence; overall F significant with no significant coefficient; coefficients change size and sign when predictors are removed or one value changes; holding the others fixed loses its meaning; single-predictor models fit nearly as well, sha256:2de3c9e933772cbf268e8cb72d35e92fdc978c9b12de7d2cd9fee637397645be — https://www.stat.uchicago.edu/~yibi/teaching/stat224/L18.pdf"
    - "HKBU MATH3805 Regression Analysis (Fall 2021), Lecture Note 7 'Multicollinearity', slide 3 and slide 12 (PDF pp.3, 12): indicators; estimation and prediction generally unaffected inside the region of the sample data, sha256:de513021ab362be808281c994fa399775f68cfd99a0aa493098396382d923834 — https://www.math.hkbu.edu.hk/~hpeng/Math3805/Lecture_Note7.pdf"
    - "Williams, 'Multicollinearity' (U. Notre Dame, rev. July 2025), pp.1-3: overall F with non-significant t statistics; wide intervals; VIF of 9 triples the standard error; estimates of two collinear coefficients offset each other, sha256:7b3603a74167b991439a81799428281df4e4b031b1513004b85e67a20020b9e8 — https://academicweb.nd.edu/~rwilliam/stats2/L11.pdf"
    - "Anderson et al., A Practitioner's Guide to Generalized Linear Models, 3rd ed. (CAS, 2007), §1.130-1.147 PDF pp.32-35: aliasing as linear dependence of design matrix columns; intrinsic, extrinsic and near aliasing, sha256:8f5cbbe67c02bdb125b9a0ccf98b54bc3d389787cee2bb7d3c0cc0786c0c34db — https://www.casact.org/sites/default/files/database/dpp_dpp04_04dpp1.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §2.9 pp.27-28 (PDF 37-38): large correlations, VIF above 10, aliased predictors dropped by software, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Multicollinearity.md
---

![[Media/Figures/Multicollinearity.svg|340]]

**Multicollinearity** is a strong linear relationship among the [[Predictor Variable|predictors]] of a regression. Collinear predictors carry nearly the same information, so the data can determine their combined effect but cannot separate the effect of each. The variance inflation factor of the coefficient of predictor $x_j$ is

> $$\text{VIF}_j = \frac{1}{1 - R_j^2}$$

- $R_j^2$ is the [[R-Squared|$R^2$]] from regressing $x_j$ on all the other predictors.

$\text{VIF}_j$ is the factor by which the variance of $\hat\beta_j$ is inflated, compared with a model in which $x_j$ is uncorrelated with the other predictors. Its smallest value is 1, and a VIF above 5 or 10 indicates a problematic amount of collinearity.

> [!example]- What is the VIF of the vehicle value coefficient, and what does it do to the standard error? {Example}
> Regressing vehicle value on the other predictors gives $R^2 = 0.92$.
>
> > [!answer]-
> > - $\text{VIF} = 1/(1 - 0.92) = 12.5$, above the usual threshold of 10.
> > - The variance of the coefficient is 12.5 times what it would be without collinearity.
> > - Its standard error is $\sqrt{12.5} = 3.54$ times as large.

## Variance of a coefficient under multicollinearity

In linear regression the variance of the estimated coefficient $\hat\beta_j$ is

> $$\text{Var}(\hat\beta_j) = \frac{\sigma^2}{\sum_{i=1}^{n} (x_{ij} - \bar{x}_j)^2} \cdot \text{VIF}_j$$

- $\sigma^2$ is the error variance, and $\bar{x}_j$ is the mean of predictor $x_j$.

The first factor is the variance of the slope in a simple regression on $x_j$ alone, which has no collinearity. With the same error variance, the VIF is therefore the square of the ratio of the coefficient's standard error in the multiple regression to its standard error in the simple regression.

> [!example]- What is its VIF, assuming the same error variance? {Example}
> The coefficient of a predictor has standard error 0.40 in a simple regression on that predictor alone and 1.10 in the multiple regression.
>
> > [!answer]-
> > - The VIF is the squared ratio of the standard errors, $(1.10/0.40)^2 = 7.56$.

## Effects of multicollinearity

1. The standard errors of the collinear coefficients are inflated, so their confidence intervals are wide. Each coefficient can be insignificant even when the overall $F$ test is significant.
2. The sizes and signs of the collinear coefficients are unstable. They can change a great deal when a predictor is added or removed or when a few observations change, and the usual interpretation of a coefficient, holding the other predictors fixed, no longer applies.
3. The fitted values and the predictive accuracy within the range of the data are largely unaffected.

Removing one predictor changes the estimates and $p$-values of the others, so a predictor that was insignificant can become significant after refitting. Insignificant predictors are therefore removed one at a time, not all at once.

> [!example]- Is the positive sign a real effect? {Example}
> A severity model includes vehicle age and vehicle value, whose correlation is $-0.94$. Alone, vehicle age has coefficient $-0.08$. With vehicle value in the model, it becomes $+0.05$.
>
> > [!answer]-
> > - The two predictors carry nearly the same information, so the fit can raise one coefficient and offset it through the other with little change in the RSS.
> > - The split of the effect between the two coefficients is therefore poorly determined, and the sign of either one is not reliable.
> > - The usual remedy is to keep one of the two predictors, or to combine them into a single variable.

## Detecting and removing multicollinearity

A correlation matrix or a [[Scatter Plot#Scatter plot matrix|scatter plot matrix]] of the predictors shows collinearity between pairs of predictors. Regressing one predictor on another and finding a high $R^2$ shows the same. Collinearity among three or more predictors can exist when no pair is highly correlated, so the VIFs are the more complete check. The usual remedies are to remove one of the collinear predictors or to combine them into a single predictor.

## Aliasing

Aliasing is the exact case, a perfect linear dependence among the columns of the [[Design Matrix#Linearly dependent columns|design matrix]], which leaves the coefficients without a unique estimate:

1. Intrinsic aliasing comes from the definition of the variables, such as an indicator for every level of a [[Categorical Predictor|categorical predictor]] together with an intercept. It is removed by dropping one level of each factor as its base level.
2. Extrinsic aliasing comes from the data, such as a level of one factor that coincides exactly with a level of another. It is removed by keeping only one of the two aliased parameters.
3. Near aliasing is a strong but not perfect dependence, usually caused by a few observations that break an otherwise exact one. It behaves like severe multicollinearity.

GLM software usually detects intrinsic and extrinsic aliasing and drops the aliased parameters.

> [!example]- A model has an intercept and two categorical predictors, with 3 and 4 levels. How many parameters does it have once intrinsic aliasing is removed? {Example}
> - Each factor loses one level as its base, so the factors contribute $3 - 1 = 2$ and $4 - 1 = 3$ parameters.
> - With the intercept, the model has $1 + 2 + 3 = 6$ parameters.
