---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:58d882af50e173ce8c0f234f1b44a0178c32eda6e25dae0e87bf2f55933af6cc
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 4 and 8 (PDF p.5); 'Parameter and Diagnostic Tables' (PDF p.7), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 PDF pp.103-109: residual plots and nonlinearity, correlated errors, funnel shape and heteroscedasticity, outliers with ordinary predictor values, leverage; Ch.7 opening PDF p.297, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Rodríguez, Lecture Notes on Generalized Linear Models (Princeton), Ch.2, §2.9.2 eq. 2.25 p.50 (standardized residual), §2.9.5-2.9.6 pp.54-55 (leverage; Cook's distance D = s²h/[(1 − h)p] with p counting the constant; values near one excessive), sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §2.4.2 p.12 (levels), §5.4.1-5.4.5 pp.48-55 (PDF 58-65: binning, polynomials, hinge max(0, x − c) with slopes added above the break, splines), §6.3 pp.67-73 (a predictable pattern in the residuals means the model can be improved; q-q plot), §6.4 p.74 (Cook's distance), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Anderson et al., A Practitioner's Guide to Generalized Linear Models, 3rd ed. (CAS, 2007), §2.49-2.60 PDF pp.53-56 (residuals, leverage, deviance residuals near normal for continuous distributions, plot against fitted values), sha256:8f5cbbe67c02bdb125b9a0ccf98b54bc3d389787cee2bb7d3c0cc0786c0c34db — https://www.casact.org/sites/default/files/database/dpp_dpp04_04dpp1.pdf"
    - "Werner & Modlin, Basic Ratemaking, 5th ed. (CAS, 2016), Ch.10 pp.174-175, 179 (PDF 186-187, 191): multivariate methods produce diagnostics and standard errors; one-way analysis includes none, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Fox & Weisberg, R package 'car' 3.1-5 reference manual, mmps, pp.89-92 (marginal model plots against each term and the fitted values), sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf"
    - "Pinheiro, Bates et al., R package 'nlme' reference manual, plot.lme examples p.235 (box plots of residuals by group); residuals.lme p.275 (Pearson and normalized residuals), sha256:baf3f50c75ad4c153a8a16d5d86b0ddf16d7745cee6cba5a2a96176b2f0efe6d — https://cran.r-project.org/web/packages/nlme/nlme.pdf"
    - "UCLA OARC, Regression with Stata, Chapter 2 'Regression Diagnostics', avplot; Cook's D combines the residual and leverage; residuals against time for independence, sha256:f801014a11450f4c42e398fe07f7ca1b3263aa01057b94f47be37494e03d5ca3 — https://stats.oarc.ucla.edu/stata/webbooks/reg/chapter2/stata-webbooksregressionwith-statachapter-2-regression-diagnostics/"
    - "CAS Exam MAS-II Content Outline 2026, Domain B task 4 (PDF p.2), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/Model Diagnostics.md
---

**Model Diagnostics** are the plots and statistics used after a model is fitted to check whether its assumptions hold, and which one fails when they do not. They judge the [[Model Fit|quality of fit]] of a model whose overall fit has been measured by [[Deviance|deviance]], [[AIC]] or [[R-Squared|$R^2$]]. A multivariate method such as a [[Generalized Linear Model|GLM]] provides these diagnostics, with standard errors and significance tests, where a one-way analysis provides none. Each assumption has its own diagnostics:

| Assumption | Diagnostic | Sign that it fails |
| --- | --- | --- |
| Mean structure | Residual plot against the fitted values and against each predictor, marginal model plot, added variable plot | A trend or curvature, or two smooths that separate |
| Variance | Residual plot against the fitted values, box plots of residuals by group | A spread that changes across the plot |
| Distribution | QQ plot of the residuals | Points that stray from the straight reference line |
| Independence | Residuals against time or collection order | Runs of residuals with the same sign |
| Influence | Leverage, Cook's distance | A record whose removal changes the estimates materially |

Each plot has its own page: the [[Residual Plot|residual plot]], the [[Marginal Model Plot|marginal model plot]], the [[Added Variable Plot|added variable plot]] and the [[QQ Plot|QQ plot]]. A plot of [[Pearson Residual|Pearson residuals]] against a candidate variable not in the model shows, by a pattern, that adding the variable would improve the model. An [[Outlier|outlier]] in a residual plot, or residuals that stray from the line of a QQ plot, are signs that the model needs adjusting.

## Remedies for a nonlinear predictor

When a residual plot or a marginal model plot shows that a continuous predictor's effect is not linear, the linear term is replaced by one of three terms:

1. A banded term, which groups the predictor's values into ranges and treats them as levels of a [[Categorical Predictor|categorical predictor]].
2. A piecewise linear term, which fits a separate slope on each segment of the predictor.
3. A [[Regression Spline|spline]] term, which fits a smooth curve.

A piecewise linear term with one hinge point $k$ adds to the linear predictor

> $$\beta_1 x + \beta_2 \max(x - k,\, 0)$$

- $x$ is the predictor's value.
- $\beta_1$ is the slope below $k$, and $\beta_1 + \beta_2$ is the slope above $k$.

> [!example]- A model includes driver age through $\beta_1 x + \beta_2 \max(x - 40, 0)$ with $\hat{\beta}_1 = 0.02$ and $\hat{\beta}_2 = 0.03$. What does the term add to the linear predictor for a driver aged 60? {Example}
> - The first part is $0.02 \times 60 = 1.2$.
> - The driver is $60 - 40 = 20$ years past the hinge, so the second part is $0.03 \times 20 = 0.6$.
> - The term adds $1.2 + 0.6 = 1.8$ to the linear predictor.

## Heteroscedasticity

[[Heteroscedasticity]] is a variance of the errors that is not constant across observations. It is checked by plotting the residuals against the predicted values, against each predictor and by group, for example with side-by-side box plots. When the model's variance function is specified correctly, it absorbs the heteroscedasticity, and the normalized residuals of the refitted model show a roughly constant spread.

## Cook's distance

Cook's distance measures the influence of observation $i$ on the fitted model: how much the parameter estimates change when the observation is removed. For a linear regression with $p$ predictors and an intercept, Cook's distance is

> $$D_i = \frac{r_i^2}{p + 1} \cdot \frac{h_{ii}}{1 - h_{ii}}$$

- $r_i = \dfrac{e_i}{\hat{\sigma}\sqrt{1 - h_{ii}}}$ is the standardized residual of observation $i$.
- $h_{ii}$ is the leverage of observation $i$, the $i$th diagonal element of the [[Hat Matrix|hat matrix]] $\mathbf{H}$.
- $p + 1$ is the number of coefficients, including the intercept.

Written in terms of the residual $e_i$ and the error variance estimate $\hat{\sigma}^2$, Cook's distance is

> $$D_i = \frac{e_i^2}{(p + 1)\,\hat{\sigma}^2} \cdot \frac{h_{ii}}{(1 - h_{ii})^2}$$

An observation is classified as influential when $D_i$ exceeds a chosen threshold, often 1. An observation with a leverage near 1 can have a large $D_i$ even with a small residual.

> [!example]- Which policy is more influential? {Example}
> A regression with 4 predictors and an intercept is fitted to 50 policies. Policy A has leverage 0.30 and standardized residual 2.1. Policy B has leverage 0.04 and standardized residual 3.0.
>
> > [!answer]-
> > - For policy A, $D_A = \frac{2.1^2}{5} \times \frac{0.30}{0.70} = 0.378$.
> > - For policy B, $D_B = \frac{3.0^2}{5} \times \frac{0.04}{0.96} = 0.075$.
> > - Policy B has the larger residual, but its low leverage keeps its influence small.
> > - Policy A is more influential, although neither exceeds the threshold of 1.

> [!trap] Treating a large residual as an influential point
> A large residual makes an observation an outlier, but its influence also depends on its leverage. An outlier among typical predictor values barely moves the fit, while a high-leverage point with a modest residual can move it a great deal.
