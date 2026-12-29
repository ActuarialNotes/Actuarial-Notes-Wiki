---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:1c615cac01f86b82fcedee3aa1a0ba3ef0f09f9484527ef0f366de2889ce11f4
  sources:
    - "Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018; MAS-I reading), publisher eBook preview, §1.2 Scope: response, explanatory, predictor and independent variables, 'covariate', PDF pp.19-20, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), eq. (3.19) and reading a coefficient printed p.72 (PDF p.82); §3.3.1 one fewer dummy variable than levels printed p.86 (PDF p.96); §3.3.3 collinearity and VIF printed pp.101-103 (PDF pp.111-113); 'covariates' for predictors printed pp.155 and 167 (PDF pp.165, 177), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.4.1 one coefficient for a continuous variable, logged predictors, PDF pp.20-21; §2.4.2 indicator columns PDF pp.22-23; §2.6 offsets PDF pp.27-29; §2.9 correlation and VIF PDF pp.37-38; §5.1 temporal control variable PDF p.56, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "CAS Exam MAS-I Content Outline 2026, Domain C tasks 5-6, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Predictor Variable.md
---

A **Predictor Variable** is a variable $x_j$ used to explain or predict the [[Response Variable|response variable]]. It is also called an explanatory variable, an independent variable or a covariate, and in ratemaking a [[Rating Variable|rating variable]]. In a [[Generalized Linear Model]] with predictors $x_1, \ldots, x_p$, the linear predictor of observation $i$ is

> $$\eta_i = \beta_0 + \beta_1 x_{i1} + \cdots + \beta_p x_{ip}$$

- $x_{ij}$ is the value of predictor $j$ for observation $i$.
- $\beta_j$ is the change in $\eta_i$ for a unit increase in $x_{ij}$, with the other predictors held fixed.

A predictor enters the linear predictor in the form the model specifies. A predictor entered through a transformation, such as its natural logarithm, contributes its coefficient multiplied by the transformed value. A continuous predictor entered as a single term contributes one coefficient, and a [[Categorical Predictor|categorical predictor]] with $k$ levels contributes $k - 1$ coefficients.

The word "independent" describes the role of a predictor in the model. It does not mean that the predictors are statistically independent of one another, and in insurance data they rarely are.

> [!example]- What is the expected frequency for an amount of insurance of 200 thousand? {Example}
> A log-link frequency GLM has $\hat{\eta} = -4.0 + 0.30 \ln x$, where $x$ is the amount of insurance in thousands.
>
> > [!answer]-
> > - The predictor enters as its natural logarithm, $\ln 200 = 5.2983$.
> > - The linear predictor is $\hat{\eta} = -4.0 + 0.30 \times 5.2983 = -2.4105$.
> > - The expected frequency is $e^{-2.4105} = 0.0898$.

## Rating variables, control variables and offsets

Not every predictor in a ratemaking model is used in the same way:

1. A rating variable has its coefficient estimated, and its relativities are used in the rating plan.
2. A [[Control Variable|control variable]], such as accident year, is fitted as a predictor so that its effect is estimated, and is then dropped when the rates are built, or set at one chosen level.
3. An [[Offset Variable|offset]], such as the logarithm of exposure, enters with its coefficient fixed at 1 rather than estimated.

> [!example]- What role does each field play in a Poisson GLM with a log link? {Example}
> A frequency file holds the claim count, earned car-years, accident year, territory, driver age and policy number. The rating plan will use territory and driver age.
>
> > [!answer]-
> > - The claim count is the response.
> > - The logarithm of earned car-years is an offset, so the model fits a frequency per car-year.
> > - Accident year is a control variable, fitted as a categorical predictor so that trend is not absorbed by territory and driver age, and then dropped from the rates.
> > - Territory and driver age are rating variables.
> > - The policy number is an identifier, not a predictor.

## Correlated predictors

When predictors are highly correlated, which is [[Multicollinearity|multicollinearity]], the variance of their coefficient estimates is inflated and the estimates become unstable. The variance inflation factor of predictor $x_j$ is

> $$\text{VIF}_j = \frac{1}{1 - R_j^2}$$

- $R_j^2$ is the $R^2$ of the regression of $x_j$ on the other predictors.

The standard error of $\hat{\beta}_j$ is $\sqrt{\text{VIF}_j}$ times what it would be if $x_j$ were uncorrelated with the other predictors. A VIF above 5 or 10 is usually considered high.

> [!example]- What is the VIF, and what are the standard error and the $t$ statistic? {Example}
> Regressing vehicle value on the other predictors gives $R_j^2 = 0.84$. If the predictors were uncorrelated, the coefficient of vehicle value, $0.15$, would have a standard error of $0.04$.
>
> > [!answer]-
> > - The VIF is $\frac{1}{1 - 0.84} = 6.25$.
> > - The standard error is $0.04\sqrt{6.25} = 0.10$.
> > - The $t$ statistic is $0.15 / 0.10 = 1.50$, compared with $0.15 / 0.04 = 3.75$ without the correlation.
