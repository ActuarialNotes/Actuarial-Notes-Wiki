---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:270c48fbb7f1740b2284a91c59edd949f32a98004cc390c41dc57229b23ffafd
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §3.2.2 eqs (3.23)-(3.24) and footnote 6, printed pp.76-77 (PDF pp.86-87); TSS and RSS, printed p.70 (PDF p.80), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.3.3 Table 2.2 and order of entry, PDF pp.13-14; §2.5.4 Tables 2.7-2.8, PDF pp.24-25; §2.6.4 Table 2.12, PDF p.31; §2.8 analysis of covariance, PDF p.42, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B, §B.3.2 eq (B.13), scaled deviance difference, exact F for normal errors, phi = 1 for binomial and Poisson, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §6.2.1 eq (17), F test, m - 1 parameters for m levels, printed pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §7.4.7 multiple comparisons after equality of means is rejected, sha256:6f38716a174792e2408d854f75eefadb292978ed3782fd08aeda1885e4f5fc08 — https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain C tasks 4 and 7, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ANOVA.md
---

![[Media/Figures/ANOVA.svg|340]]

**ANOVA**, the analysis of variance, is the division of the [[Residual Sum of Squares#Total sum of squares|total sum of squares]] of a response into the part a model explains and the part it leaves unexplained, used to test whether the model explains any of the variation. Regression software prints the division as an ANOVA table. For a [[Linear Regression|linear regression]] with an intercept, $p$ predictors and $n$ observations, the ANOVA table is:

| Source | Sum of squares | Degrees of freedom | Mean square |
| --- | --- | --- | --- |
| Regression | $\text{TSS} - \text{RSS}$ | $p$ | $(\text{TSS} - \text{RSS})/p$ |
| Residual | $\text{RSS}$ | $n - p - 1$ | $\text{RSS}/(n - p - 1)$ |
| Total | $\text{TSS}$ | $n - 1$ | |

In both the sum of squares and the degrees of freedom columns, the regression and residual rows add up to the total row. The residual mean square is $\hat\sigma^2$, the estimate of the error variance. The test of $H_0\colon \beta_1 = \cdots = \beta_p = 0$, that no predictor is related to the response, against the alternative that at least one $\beta_j$ is not zero, uses the statistic

> $$F = \frac{(\text{TSS} - \text{RSS})/p}{\text{RSS}/(n - p - 1)}$$

- Under $H_0$ and with normal errors, $F$ has an [[F-Distribution|$F$ distribution]] with $p$ and $n - p - 1$ degrees of freedom. Without normal errors this holds approximately when $n$ is large.

$H_0$ is rejected at level $\alpha$ when $F$ exceeds the upper-$\alpha$ critical value of that distribution. Software output gives $p$ as the numerator degrees of freedom of $F$ and $n - p - 1$ as the residual degrees of freedom, from which $n$ follows.

> [!example]- A regression with 2 predictors and an intercept is fitted to 50 observations, with $\text{TSS} = 1{,}000$ and $\text{RSS} = 320$. Is the regression significant at the 5% level? {Example}
> - The regression sum of squares is $1{,}000 - 320 = 680$ on $p = 2$ degrees of freedom, a mean square of 340.
> - The residual sum of squares is 320 on $50 - 2 - 1 = 47$ degrees of freedom, a mean square of $6.8$.
> - $F = 340/6.8 = 50$.
> - The 5% critical value of $F$ with 2 and 47 degrees of freedom is $3.195$, so $H_0$ is rejected: at least one predictor is related to the response.

## One-way analysis of variance

One-way ANOVA tests whether the means of $J$ groups are equal. It is the regression of the response on $J - 1$ group indicators, so the regression sum of squares is the between-group sum of squares, and the RSS is the within-group sum of squares $\sum_j \sum_i (y_{ij} - \bar{y}_j)^2$. The statistic is

> $$F = \frac{(\text{TSS} - \text{RSS})/(J - 1)}{\text{RSS}/(n - J)}$$

- $\bar{y}_j$ is the mean of group $j$, and $n$ is the total number of observations.
- Under $H_0$ that all the group means are equal, and with normal errors, $F$ has an $F$ distribution with $J - 1$ and $n - J$ degrees of freedom.

When $H_0$ is rejected, [[Multiple Comparisons|multiple comparison]] procedures find which means differ. Adding a continuous covariate to the group indicators gives an [[Analysis of Covariance|analysis of covariance]].

> [!example]- Do the mean severities differ at the 5% level? {Example}
> Claim severities from three territories, 10 claims each, give a between-group sum of squares of 1,200 and a within-group sum of squares of 5,400.
>
> > [!answer]-
> > - The between-group mean square is $1{,}200/(3 - 1) = 600$.
> > - The within-group mean square is $5{,}400/(30 - 3) = 200$.
> > - $F = 600/200 = 3.0$.
> > - The 5% critical value of $F$ with 2 and 27 degrees of freedom is $3.354$, so $H_0$ is not rejected: the data do not show different mean severities.

## F test for nested models

To test whether $q$ of the coefficients of a model with $p$ predictors are all zero, the restricted model without them is compared with the full model by the statistic

> $$F = \frac{(\text{RSS}_0 - \text{RSS})/q}{\text{RSS}/(n - p - 1)}$$

- $\text{RSS}_0$ is the residual sum of squares of the restricted model, and $\text{RSS}$ is that of the full model.
- Under $H_0$ and with normal errors, $F$ has an $F$ distribution with $q$ and $n - p - 1$ degrees of freedom.

The overall test is the case $q = p$, in which the restricted model has only the intercept and $\text{RSS}_0 = \text{TSS}$. A sequential ANOVA table lists, for each predictor in the order it entered the model, the drop in RSS from adding it, so a predictor's row depends on the predictors entered before it.

> [!example]- Is the factor significant at the 5% level? {Example}
> With 24 observations, a model with 1 predictor has $\text{RSS}_0 = 18.0$. Adding a 3-level factor, as 2 indicators, gives $\text{RSS} = 12.0$.
>
> > [!answer]-
> > - The full model has $p = 3$ predictors, so its residual degrees of freedom are $24 - 3 - 1 = 20$.
> > - The numerator is $(18.0 - 12.0)/2 = 3.0$ and the denominator is $12.0/20 = 0.6$, so $F = 5.0$.
> > - The 5% critical value of $F$ with 2 and 20 degrees of freedom is $3.493$, so the factor is significant.

## Analysis of deviance

A [[Generalized Linear Model|generalized linear model]] is compared with a smaller model nested in it by the change in [[Deviance|deviance]]. Scaled by the [[Dispersion Parameter|dispersion parameter]] $\phi$, the change is approximately chi-squared:

> $$\frac{D_0 - D}{\phi} \sim \chi^2_q$$

- $D_0$ is the deviance of the smaller model and $D$ that of the larger model.
- $q$ is the number of parameters the larger model adds, which is the difference in their residual degrees of freedom.

A categorical predictor with $J$ levels adds $J - 1$ parameters. For the Poisson and binomial distributions $\phi = 1$, so the change in deviance itself is compared with the chi-squared critical value. When $\phi$ is estimated, the statistic $F = (D_0 - D)/(q\hat\phi)$ is compared with an $F$ distribution. A significant drop in deviance means the added terms are needed, and otherwise they can be dropped.

> [!example]- Is the interaction needed at the 5% level? {Example}
> A Poisson log-linear model has deviance 25.3 on 12 degrees of freedom. Adding an interaction gives deviance 14.1 on 9 degrees of freedom.
>
> > [!answer]-
> > - The change in deviance is $25.3 - 14.1 = 11.2$ on $12 - 9 = 3$ degrees of freedom.
> > - The 5% critical value of $\chi^2_3$ is $7.815$.
> > - $11.2 > 7.815$, so the interaction is needed.
