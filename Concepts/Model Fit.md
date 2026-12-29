---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:d089e8f744f4053a04549a7b54b7ded66544b9841993a09b8fa5d2cfe1d9e7f5
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §6.1.1-6.1.2 pp.62-63 (PDF 72-73: null and saturated models, scaled deviance eqs.15-16, unscaled = scaled × φ), §6.2 pp.64-67 (PDF 74-77: nested models, deviance falls as predictors are added, AIC, BIC), §6.3.1 pp.67-69 (PDF 77-79: deviance residuals near normal, the exception for discrete and point-mass distributions, randomized quantile and binned working residuals), §6.3.2 pp.70-72 (fanning and trends), §6.4 pp.73-74 (PDF 83-84: model stability, Cook's distance, cross validation, bootstrap), §7.1-7.2.1 pp.75-77 (PDF 85-87: actual and predicted on holdout data, by quantile), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Anderson et al., A Practitioner's Guide to Generalized Linear Models, 3rd ed. (CAS, 2007), §2.50-2.60 PDF pp.54-56 (deviance residuals; tested for normality for continuous distributions, §2.52; not normal for discrete ones, §2.54; plot against fitted values), sha256:8f5cbbe67c02bdb125b9a0ccf98b54bc3d389787cee2bb7d3c0cc0786c0c34db — https://www.casact.org/sites/default/files/database/dpp_dpp04_04dpp1.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 PDF pp.103-107 (residuals against fitted values: trend and funnel), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Fox & Weisberg, R package 'car' 3.1-5 reference manual, mmps, pp.89-92 (smooth of the data and smooth of the fitted values), sha256:5471a6e3292bcc8fcd9a83bf8f912989ce46de55e4a323595bcbb91a9d591cd3 — https://cran.r-project.org/web/packages/car/car.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 3, 7 and 8 (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Model Fit.md
---

**Model Fit** is how closely a fitted model's predictions agree with the observed outcomes. For a [[Generalized Linear Model|generalized linear model]], the fit is summarized by the scaled [[Deviance|deviance]], which is

> $$D^* = 2\left[l_{\text{sat}} - l_{\text{model}}\right]$$

- $l_{\text{sat}}$ is the maximized log-likelihood of the saturated model.
- $l_{\text{model}}$ is the maximized log-likelihood of the fitted model.

The deviance is $D = \phi D^*$, so the scaled deviance is the deviance divided by the [[Dispersion Parameter|dispersion parameter]] $\phi$. The deviance measures how far the model is from the saturated model, so a smaller deviance means a better fit and a large deviance a poor one.

> [!example]- A Poisson GLM has maximized log-likelihood $-1{,}480$, and the saturated model has $-1{,}350$. What is the model's deviance? {Example}
> - The scaled deviance is $D^* = 2[-1{,}350 - (-1{,}480)] = 260$.
> - A Poisson model has $\phi = 1$, so the deviance is also $D = 260$.

## The null model and the saturated model

The fit of every model lies between two extremes:

1. The null model has only an intercept, and it predicts the mean of the response, $\bar{y}$, for every record. Its deviance is the null deviance.
2. The saturated model has as many linearly independent parameters as records. It reproduces every observed response exactly, so its linear predictor is $g(y_i)$ for each record, whatever the link $g$. Its deviance is zero.

## Deviance and added parameters

Adding a parameter to a model never raises its deviance. A lower deviance alone is therefore not a reason to adopt a more complex model, because it would always favour the largest model and lead to overfitting. Nested models are compared by a [[Likelihood Ratio Test|likelihood ratio test]] of the added parameters, and any models by a criterion that charges for each parameter, such as [[AIC]] or [[BIC]].

> [!example]- A Poisson frequency GLM on 20,000 policies has null deviance 9,840. Adding 11 rating-variable parameters lowers the deviance to 9,312. Are the variables significant? {Example}
> - For a Poisson model $\phi = 1$, so the drop in deviance is the likelihood ratio statistic, $9{,}840 - 9{,}312 = 528$.
> - The statistic has 11 degrees of freedom, and $\chi^2_{0.05,\,11} = 19.68$.
> - $528 > 19.68$, so the variables are significant.
> - They explain only $528/9{,}840 = 5.4\%$ of the null deviance, which is usual for claim counts, where most of the variation is random.

## Diagnostic plots of fit

The [[Model Diagnostics|diagnostic plots]] show where a model fits badly:

1. A [[Residual Plot|residual plot]] against the fitted values shows a trend when the mean is misspecified and a fan when the variance function is wrong.
2. A [[Marginal Model Plot|marginal model plot]] overlays a smooth of the observed response and a smooth of the fitted values against each predictor. The two agree when the model captures that predictor's relationship and separate when structure is missing.
3. A [[QQ Plot|QQ plot]] of the [[Deviance Residual|deviance residuals]] against normal quantiles should track the reference line with only small random departures, because the deviance residuals of a correct model are approximately normal when the response is continuous. For a discrete distribution, such as the Poisson or negative binomial, or one with a point mass, such as the Tweedie at zero, the deviance residuals will likely not be normal even when the model is correct. Randomized quantile residuals or binned working residuals are read instead.

When the deviance residuals of a [[Gamma]] severity model rise above the line at the high end, the claims are more right-skewed than the Gamma captures. A distribution with a heavier right tail, such as the inverse Gaussian, is the natural alternative.

## Actual-to-predicted ratio

A rating model's fit is checked on a [[Holdout Sample|holdout sample]] by grouping the records and comparing actual with predicted losses in each group. The actual-to-predicted ratio of a group is

> $$\frac{\text{total actual losses}}{\text{total predicted losses}}$$

A ratio near 1 indicates a good fit in that group. The fit is judged by how far the ratio is from 1, not by the dollar size of the gap. A better model has ratios close to 1 in every group, such as every quantile of the prediction. An overall ratio near 1 only shows that the total predicted equals the total actual, and it can hide errors that offset at the two ends.

> [!example]- On holdout data, a pure premium model's predicted and actual losses are compared by vehicle age band. Where does the model fit badly? {Example}
>
> | Vehicle age | Predicted | Actual |
> | --- | --- | --- |
> | 0 to 3 years | 1,200,000 | 1,236,000 |
> | 4 to 7 years | 1,500,000 | 1,470,000 |
> | 8 to 11 years | 900,000 | 882,000 |
> | 12 years and over | 400,000 | 460,000 |
>
> - The actual-to-predicted ratios are 1.03, 0.98, 0.98 and 1.15.
> - Overall, the ratio is $4{,}048{,}000/4{,}000{,}000 = 1.012$, so the model is balanced in total.
> - The model under-predicts the oldest vehicles by 15%, which is where it fits badly.

## Model stability

Model stability is the sensitivity of a model's results, such as its relativities, to small changes in the data, such as removing or adding a few records. A record with a large [[Model Diagnostics#Cook's distance|Cook's distance]] is highly influential, because the parameter estimates change materially when it is removed. Estimates that change across [[Cross-Validation|cross-validation]] folds or [[Bootstrap|bootstrap]] samples show a fit that may not hold on new data.

> [!trap] Choosing the model with the lowest deviance
> The deviance never rises when a parameter is added, so among nested models the largest always has the lowest deviance. Compare models with a likelihood ratio test or with AIC or BIC, which account for the added parameters.
