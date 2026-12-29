---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:b0beaac7b63ef737ce0387d83efd7fe3508683c82a9fb8875f9488fd9cca2c9d
  sources:
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 'Linear Models for Continuous Data', §2.2.1 (2.7), PDF pp.6-7; §2.9.1 residuals (2.23), fitted values Xb = Hy, hat matrix, PDF p.49, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.1.2 and §B.2 fitted values g^-1(eta-hat), PDF pp.3-4, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.3.2 offset = log exposure in the linear predictor, PDF p.10, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.1.2-2.1.3 link, inverse link and worked prediction, printed pp.4-6 (PDF pp.14-16), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.1.1 residuals and fitted line, printed p.62 (PDF p.72); §3.3.2 interaction term (3.31), printed p.88 (PDF p.98), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Fitted Values.md
---

**Fitted Values** are a model's estimates of the mean response at the predictor values of the observations it was fitted to. In a [[Linear Regression|linear regression]] with estimated coefficients $\hat\beta_0, \ldots, \hat\beta_p$, the fitted value of observation $i$ is

> $$\hat{y}_i = \hat\beta_0 + \hat\beta_1 x_{i1} + \cdots + \hat\beta_p x_{ip}$$

- $x_{ij}$ is the value of predictor $j$ for observation $i$.

The difference between an observation and its fitted value is its [[Residual|residual]], $e_i = y_i - \hat{y}_i$.

> [!example]- A simple regression gives the fitted line $\hat{y} = 25.8 + 1.6x$. An observation has $x = 15$ and $y = 52$. What are its fitted value and its residual? {Example}
> - The fitted value is the line's value at $x = 15$: $\hat{y} = 25.8 + 1.6(15) = 49.8$.
> - The residual is $52 - 49.8 = 2.2$.

## Fitted values in matrix form

For all $n$ observations at once, the vector of fitted values is

> $$\hat{\mathbf{y}} = \mathbf{X}\hat{\boldsymbol\beta}$$

- $\mathbf{X}$ is the [[Design Matrix|design matrix]] and $\hat{\boldsymbol\beta} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}$ is the [[Ordinary Least Squares|least squares]] estimate.

Equivalently, $\hat{\mathbf{y}} = \mathbf{H}\mathbf{y}$, where $\mathbf{H}$ is the [[Hat Matrix|hat matrix]], so each $\hat{y}_i = \sum_j h_{ij}\, y_j$ is a weighted combination of all the responses.

> [!example]- The design matrix has rows $(1, 1)$, $(1, 2)$ and $(1, 3)$, and the estimates are $\hat\beta_0 = 0.3333$ and $\hat\beta_1 = 1.5$. What are the fitted values? {Example}
> - Each fitted value is a row of $\mathbf{X}$ times $\hat{\boldsymbol\beta}$.
> - The fitted values are $0.3333 + 1.5 = 1.8333$, $0.3333 + 3 = 3.3333$ and $0.3333 + 4.5 = 4.8333$.

## Fitted values of a generalized linear model

In a [[Generalized Linear Model|generalized linear model]] with [[Link Function|link function]] $g$, the fitted mean of observation $i$ is

> $$\hat\mu_i = g^{-1}(\hat\eta_i)$$

- $\hat\eta_i = \hat\beta_0 + \hat\beta_1 x_{i1} + \cdots + \hat\beta_p x_{ip}$ is the fitted linear predictor, including any [[Offset Variable|offset]].
- $g^{-1}$ is the inverse of the link function.

$\hat\eta_i$ is the fitted value on the link scale and $\hat\mu_i$ is the fitted value on the response scale. With a log link, $\hat\mu_i = e^{\hat\eta_i}$, so the log of a fitted mean is the sum of the intercept and the coefficients that apply to the observation. Taking logs of fitted means and differencing them therefore recovers the coefficients.

> [!example]- What is the fitted claim count of a rural policy with 0.5 years of exposure and of an urban policy with 1 year? {Example}
> A Poisson model with a log link has $\hat\eta = \ln(\text{exposure}) - 2.0 + 0.4\,I_{\text{urban}}$.
>
> > [!answer]-
> > - For the rural policy, $\hat\eta = \ln 0.5 - 2.0 = -2.6931$, so $\hat\mu = e^{-2.6931} = 0.0677$.
> > - For the urban policy, $\hat\eta = \ln 1 - 2.0 + 0.4 = -1.6$, so $\hat\mu = e^{-1.6} = 0.2019$.

> [!example]- What is the interaction coefficient? {Example}
> A log-link model with two indicators, $R$ and $F$, and their interaction has fitted means 0.10 for the base cell, 0.15 when only $R = 1$, 0.12 when only $F = 1$ and 0.24 when both are 1.
>
> > [!answer]-
> > - With a log link, $\ln \hat\mu$ is the intercept plus the coefficients that apply to the cell.
> > - The interaction coefficient is what the cell with both indicators adds beyond the two separate effects:
> >
> > $$\hat\beta_{RF} = \ln \hat\mu_{RF} - \ln \hat\mu_R - \ln \hat\mu_F + \ln \hat\mu_{\text{base}}$$
> >
> > - The coefficient is $\ln \frac{0.24 \times 0.10}{0.15 \times 0.12} = \ln 1.3333$, which is $0.2877$.
