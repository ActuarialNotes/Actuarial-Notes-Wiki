---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9d226f955410624794d827c96d53cc0bd04ce9986ac78d4f36aac7626186d9ca
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §6.1.2 eqs (15)-(16) and fn.12, printed p.63 (PDF p.73); §6.2.1 eq.(17), printed pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.2 eqs (B.11)-(B.13), normal deviance = RSS, chi-squared and F tests, phi = 1 for binomial and Poisson, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.2-4.2.3 Poisson deviance, chi-squared on n - p, nested differences, PDF pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.3 'Logit Models for Binary Data', §3.2.2-3.2.3 deviance of grouped and individual binary data, PDF pp.11-13, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.2.2 eq.(3.24) partial F statistic, printed p.77 (PDF p.87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "NCRM, Poisson Regression Models for Count Data, 'Goodness of Fit Statistics for Poisson Regression', slides 12-14: deviance as a fit test; the chi-squared approximation is usually poor when expected cell frequencies are less than 5, sha256:a4da115cc153a2a1e83c17fa1931fd424402736a20339793006ce7f469d0dce2 — https://www.ncrm.ac.uk/resources/online/poisson_regression_models/downloads/Goodness_of_fit_statistics_poisson_regression.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Deviance.md
---

![[Media/Figures/Deviance.svg|340]]

The **Deviance** of a [[Generalized Linear Model]] measures how far the fitted model is from the saturated model, the model with one parameter for each observation, which fits every observation exactly. The scaled deviance is twice the difference between the maximized log-likelihoods of the saturated model and the fitted model:

> $$D^* = 2\left[\,l_{\text{sat}} - l(\hat{\boldsymbol{\beta}})\,\right]$$

- $l_{\text{sat}}$ is the maximized log-likelihood of the saturated model.
- $l(\hat{\boldsymbol{\beta}})$ is the maximized log-likelihood of the fitted model.

The deviance, also called the unscaled deviance, is the scaled deviance multiplied by the [[Dispersion Parameter|dispersion parameter]] $\phi$:

> $$D = \phi\, D^*$$

For the Poisson and the binomial, $\phi = 1$, so the two are equal. The deviance is never negative, and the saturated model has deviance 0. A smaller deviance means a fitted model closer to the saturated model, which is a better fit. As a function of the coefficients, the deviance is smallest where the log-likelihood is largest, so its minimum is at the [[Maximum Likelihood Estimation|maximum likelihood estimate]].

## Deviance of common distributions

For a [[Normal Distribution|normal]] response with the identity link, the deviance is the [[Residual Sum of Squares|residual sum of squares]]:

> $$D = \sum_{i=1}^{n} (y_i - \hat{\mu}_i)^2 \quad \text{for a normal response}$$

For a [[Poisson Distribution|Poisson]] response, the deviance is

> $$
> \begin{aligned}
> & D = 2\sum_{i=1}^{n}\left[\,y_i \ln\frac{y_i}{\hat{\mu}_i} - (y_i - \hat{\mu}_i)\right] \\
> & \text{for a Poisson response}
> \end{aligned}
> $$

- A term with $y_i = 0$ has $y_i \ln(y_i/\hat{\mu}_i) = 0$.

> [!example]- A Poisson GLM gives fitted means 3, 4 and 1 for observed counts 2, 5 and 1. What is its deviance? {Example}
> - The first observation contributes $2 \ln\frac{2}{3} - (2 - 3) = 0.1891$.
> - The second contributes $5 \ln\frac{5}{4} - (5 - 4) = 0.1157$.
> - The third has $y_i = \hat{\mu}_i$, so it contributes 0.
> - The deviance is $2(0.1891 + 0.1157) = 0.6096$.

## Comparing nested models

When a smaller model is nested in a larger one, the drop in scaled deviance tests whether the extra parameters improve the fit. When $\phi$ is known, the test statistic is

> $$
> \begin{aligned}
> & \text{Test Statistic} = D^*_{\text{small}} - D^*_{\text{large}} \\
> & \text{when } \phi \text{ is known}
> \end{aligned}
> $$

- Under the hypothesis that the smaller model is adequate, it has approximately a [[Chi-Squared Distribution|chi-squared distribution]] with degrees of freedom equal to the number of extra parameters in the larger model.

This is the [[Likelihood Ratio Test|likelihood ratio test]]. The scaled deviance of one model can also test its fit. For a Poisson response in large samples whose expected counts are not small, or a binomial response in reasonably large groups, it has approximately a chi-squared distribution with $n - k$ degrees of freedom, where $n$ is the number of observations or groups and $k$ is the number of estimated coefficients.

For a Poisson response, the approximation is usually poor when the expected counts are less than 5. For individual binary responses, the distribution of the deviance does not converge to a chi-squared distribution, so the deviance cannot test the fit.

> [!example]- Does territory improve the model at the 5% level? {Example}
> A Poisson GLM with only an intercept has deviance 45.2 on 49 degrees of freedom. Adding territory, with 3 levels, gives deviance 30.8 on 47 degrees of freedom.
>
> > [!answer]-
> > - For a Poisson model $\phi = 1$, so the statistic is $45.2 - 30.8 = 14.4$.
> > - Territory adds $49 - 47 = 2$ parameters, so the statistic is compared with a chi-squared distribution with 2 degrees of freedom.
> > - The 5% critical value is $5.991$, and $14.4 > 5.991$, so territory improves the model.

## The F test when the dispersion is estimated

When $\phi$ is estimated, as for a normal or a gamma response, nested models are compared with the [[F-Distribution|F statistic]]

> $$F = \frac{(D_{\text{small}} - D_{\text{large}})/r}{D_{\text{large}}/(n - k_{\text{large}})}$$

- $r$ is the number of extra parameters in the larger model.
- $k_{\text{large}}$ is the number of estimated coefficients in the larger model.
- $F$ has $r$ and $n - k_{\text{large}}$ degrees of freedom.

The denominator is the larger model's estimate of $\phi$, which may instead be its Pearson estimate.

> [!example]- Is the interaction significant at the 5% level? {Example}
> A normal linear model has residual sum of squares 520 on 46 degrees of freedom. Adding an interaction with 2 coefficients lowers it to 400 on 44 degrees of freedom.
>
> > [!answer]-
> > - For a normal response the deviance is the residual sum of squares, so the drop is $520 - 400 = 120$.
> > - The statistic is $F = \frac{120 / 2}{400 / 44} = \frac{60}{9.091} = 6.6$.
> > - The 5% critical value of $F$ with 2 and 44 degrees of freedom is $3.21$, and $6.6 > 3.21$, so the interaction is significant.

> [!trap] Scaled and unscaled deviance named the other way round
> Dobson and Barnett call $2[\,l_{\text{sat}} - l(\hat{\boldsymbol{\beta}})\,]$ the deviance, which is the scaled deviance $D^*$ on this page. Check which quantity a question gives before dividing by $\phi$. For the Poisson and the binomial, $\phi = 1$ and the two are equal.
