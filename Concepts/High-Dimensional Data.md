---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:11eb2c7f262c6dd7550bbf39d57d0fed859c571cfefc11f0e1ae7b65ebec19aa
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), §6.4.1-6.4.4, printed pp.261-267 (PDF pp.269-275): definition and p slightly smaller than n, perfect fit, Figs 6.22-6.24, Cp/AIC/BIC and adjusted R², forward stepwise/ridge/lasso/PCR, curse of dimensionality, multicollinearity, one of many models, report test or cross-validation error; §3.2.2 RSS falls and R² rises with each added variable, RSE = sqrt(RSS/(n-p-1)), printed p.80 (PDF p.90); §6.1.3 Cp and the error variance, PDF p.241, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Shalizi, 36-401 Modern Regression (Carnegie Mellon, 2015), Lecture 26, §5 'Inference after Selection, Again', PDF p.7: p-values are valid only if the model is chosen independently of the data used to compute them, sha256:15494dc7d5de656062a62ae798ca35b1c5357a8d3c021128bd7fe30d73b54eb3 — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/26/lecture-26.pdf"
    - "Shalizi, 36-401 Modern Regression (Carnegie Mellon, 2015), Lecture 21, PDF p.6 (adjusted R² penalizes too little for selection) and PDF pp.13-14 (selection on pure noise gives a significant F test), sha256:dc9377f24df0529e9fdbefd262d70054b8f5a5d74deb9df51581c011b7b612ae — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/21/lecture-21.pdf"
    - "Rodríguez, Lecture Notes on Generalized Linear Models (Princeton), Ch.2 Linear Models for Continuous Data, §2.2.3 estimate of sigma² with the bias corrected, PDF p.8, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/High-Dimensional Data.md
---

**High-Dimensional Data** is a data set whose number of predictors $p$ is larger than, or close to, its number of observations $n$. When a least squares regression has at least as many coefficients as observations, $p + 1 \ge n$, it fits the training data exactly whether or not the predictors are related to the response:

> $$\text{RSS} = 0 \quad \text{and} \quad R^2 = 1$$

- $\text{RSS}$ is the [[Residual Sum of Squares|residual sum of squares]] and $R^2$ is the [[R-Squared|coefficient of determination]] on the training data.

The RSS never increases and $R^2$ never decreases as predictors are added, so on high-dimensional data they are no evidence of a good model. Adding predictors unrelated to the response drives the training MSE to 0 while the test MSE grows.

> [!example]- What are the fit and its $R^2$, and what does it predict for a 10-year-old vehicle? {Example}
> A least squares line $y = \beta_0 + \beta_1 x$ is fitted to two vehicles, with ages and loss costs $(2, 300)$ and $(5, 150)$.
>
> > [!answer]-
> > - Two coefficients and two observations give an exact fit through both points.
> > - The slope is $(150 - 300)/(5 - 2) = -50$, and the intercept is $300 + 50(2) = 400$.
> > - Both residuals are 0, so $\text{RSS} = 0$ and $R^2 = 1$.
> > - The prediction for a 10-year-old vehicle is $400 - 50(10) = -100$, a negative loss cost.

## Estimating the error variance

The usual estimate of the error variance $\sigma^2$ is

> $$\hat\sigma^2 = \frac{\text{RSS}}{n - p - 1}$$

When $p$ is close to $n$, the estimate is near 0, and when $p + 1 \ge n$ it is undefined. $C_p$, [[AIC]] and [[BIC]] all use $\hat\sigma^2$, so they are unreliable on high-dimensional data, and so is adjusted $R^2$, which can reach 1. They are also computed on the same data used to choose the model.

## Methods for high-dimensional data

Less flexible methods are used on high-dimensional data: forward stepwise selection ([[Variable Selection|variable selection]]), ridge regression and the lasso ([[Regularization|regularization]]) and [[Principal Components Regression|principal components regression]]. Their penalty or their limit on the number of predictors keeps the fit from passing through every observation. The tuning parameter is chosen by [[Cross-Validation|cross-validation]], which estimates the test error even when $p > n$. The test error tends to rise as predictors are added unless they are truly associated with the response, which is called the curse of dimensionality.

## Interpreting the results

On high-dimensional data any predictor can be written as a linear combination of the others, so [[Multicollinearity|multicollinearity]] is extreme. A selected set of predictors is one of many sets that would predict about as well, and it is not shown to be the set that drives the response. The p-values and standard errors of a fit whose predictors were chosen because they fit the same data are not valid, because among many candidate predictors some noise predictors look highly significant by chance. Adjusted $R^2$ penalizes only the predictors in the final model, not the search over all the candidates, so it remains optimistic after a selection. The performance of the model is reported as its error on an independent test set or its cross-validated error, never as its fit to the training data.

High-dimensional data, with many predictors, are different from a [[High Dimensional Variables|high-dimensional variable]], a single categorical variable with so many levels that most of them have little data.

> [!trap] Reporting the training fit of a selected model
> A model with 12 of 3,000 candidate telematics predictors, fitted to 400 drivers, can have a training $R^2$ of 0.97 and very small p-values with no real predictive power. Only its test error or cross-validated error shows how well it predicts.
