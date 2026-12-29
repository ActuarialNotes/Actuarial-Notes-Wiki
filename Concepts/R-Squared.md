---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:683dc3afe259852207c941cbadd0c5391f90895c4e7466683a15f6cf27a6ae0b
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy; MAS-I reading), §3.1.3 eqs. 3.17-3.18, printed p.70 (PDF p.80); §3.2.2 eq. 3.23 and R-squared as predictors are added, printed pp.76-80 (PDF pp.86-90); §6.1.3 eq. 6.4, printed pp.234-235 (PDF pp.242-243); §6.4.2 perfect fit when coefficients equal observations, printed pp.262-264 (PDF pp.270-272), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Ruczinski, JHSPH 140.752 notes ch.11, §11.3 and Theorem 11.18, Note 11.19 (R^2 generalizes r^2), PDF p.6, sha256:8209540855eeb5ad38335b76d71f016b2216a480cde2c4e76659de15cefb53b7 — https://www.biostat.jhsph.edu/~iruczins/teaching/140.752/notes/ch11.pdf"
    - "Shalizi, CMU 36-401 Modern Regression (Fall 2015), Lecture 21 (model selection), §2.1 'R2 and Adjusted R2' PDF pp.5-6 and §7 'Inference after Selection' PDF pp.13-15, sha256:dc9377f24df0529e9fdbefd262d70054b8f5a5d74deb9df51581c011b7b612ae — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/21/lecture-21.pdf"
    - "Rodriguez, GLM lecture notes (Princeton), ch.3 'Logit Models for Binary Data', §3.8 pseudo-R-squared as the proportion of deviance explained against the null model, PDF p.50, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (the copy served on 2026-12-29), Domain C task 7, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/R-Squared.md
---

![[Media/Figures/R-Squared.svg|340]]

**R-Squared**, $R^2$, also called the coefficient of determination, is the proportion of the total variation in the response that a regression explains. It is

> $$R^2 = 1 - \frac{\text{RSS}}{\text{TSS}}$$

- $\text{RSS}$ is the [[Residual Sum of Squares|residual sum of squares]], the variation the model leaves unexplained.
- $\text{TSS} = \sum (y_i - \bar{y})^2$ is the [[Residual Sum of Squares#Total sum of squares|total sum of squares]].

For a [[Ordinary Least Squares|least squares]] fit with an intercept, $R^2$ lies between 0 and 1. In simple linear regression it equals $r^2$, the square of the sample [[Correlation|correlation]] between $x$ and $y$. $R^2$ is one summary over the whole data set, so it says nothing about how well the model fits in any part of the data.

> [!example]- A regression of claim severity on vehicle age has $\text{TSS} = 10{,}000$ and $\text{RSS} = 3{,}500$. What is $R^2$? {Example}
> - $R^2 = 1 - 3{,}500/10{,}000 = 0.65$.
> - Vehicle age explains 65% of the variation in claim severity.

## Adjusted R-squared

$R^2$ never decreases when a predictor is added, even an irrelevant one, and it reaches 1 when the number of coefficients equals the number of observations. Adjusted $R^2$ divides each sum of squares by its degrees of freedom, so it penalizes the number of predictors $p$:

> $$R^2_{\text{adj}} = 1 - \frac{\text{RSS}/(n - p - 1)}{\text{TSS}/(n - 1)}$$

- $n$ is the number of observations.

In terms of $R^2$, the same quantity is

> $$R^2_{\text{adj}} = 1 - (1 - R^2)\,\frac{n - 1}{n - p - 1}$$

Adjusted $R^2$ penalizes only the predictors in the final model, not the search over all the candidates, so after selecting from many candidates it is still optimistic.

> [!example]- A regression with 5 predictors and an intercept, fitted to 50 observations, has $R^2 = 0.65$. What is the adjusted $R^2$? {Example}
> - The residual degrees of freedom are $n - p - 1 = 50 - 5 - 1 = 44$.
> - $R^2_{\text{adj}} = 1 - 0.35(49/44)$, which is $0.6102$.

## The F statistic in terms of R-squared

The [[ANOVA|overall $F$ statistic]] of a regression with an intercept depends on the sums of squares only through $\text{RSS}/\text{TSS}$. Dividing its numerator and denominator by TSS gives

> $$F = \frac{R^2/p}{(1 - R^2)/(n - p - 1)}$$

So $F$ can be found from $R^2$, $n$ and $p$ alone, and solving for $R^2$ gives $R^2 = pF/(pF + n - p - 1)$.

> [!example]- Software reports "F-statistic: 20 on 4 and 45 DF" for a regression with an intercept. What is $R^2$? {Example}
> - The numerator degrees of freedom give $p = 4$, and the denominator degrees of freedom give $n - p - 1 = 45$.
> - $R^2 = \frac{4(20)}{4(20) + 45} = \frac{80}{125} = 0.64$.

## Deviance R-squared of a generalized linear model

For a [[Generalized Linear Model|generalized linear model]], the analogue of $R^2$ is based on the [[Deviance|deviance]]:

> $$R^2_D = 1 - \frac{D}{D_0}$$

- $D$ is the deviance of the fitted model and $D_0$ is the deviance of the model with only an intercept.

> [!example]- A Poisson model has deviance 120, and the intercept-only model has deviance 400. What is the deviance $R^2$? {Example}
> - $R^2_D = 1 - 120/400 = 0.70$.

> [!trap] Comparing models of different sizes by R-squared
> Because $R^2$ never decreases as predictors are added, the larger of two models always has at least the same $R^2$, and a smaller RSS. Use $R^2$ only to compare models with the same number of parameters. Compare models of different sizes with adjusted $R^2$, [[AIC]], [[BIC]] or [[Cross-Validation|cross-validation]].
