---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:e25703002b35399f4c719348890cf24dbbe9b2ec10b0cd9a0394ac951c77dabd
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), §4.2 linear regression on a 0/1 response, PDF pp.142-143; §4.3.1-4.3.2 eqs (4.2)-(4.4), logistic function, odds, log odds, factor e^beta1, maximum likelihood, PDF pp.144-145; §4.3.5 multinomial logistic regression, PDF p.150; §4.6.3 link functions, PDF p.180, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Rodríguez, Lecture Notes on Generalized Linear Models (Princeton), Ch.3 Logit Models for Binary Data, §3.1.2 Bernoulli variance pi(1-pi), PDF p.3; §3.1.3 linear probability model, odds, logit, PDF pp.5-7; §3.1.4 logistic model, odds ratio, no constant effect on the probability, PDF pp.7-9; §3.7 probit link and its similarity to the logit, PDF pp.41-45, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf"
    - "Rodríguez, Lecture Notes on Generalized Linear Models (Princeton), App. B Generalized Linear Model Theory, §B.1.2 logit as the canonical link of the binomial, PDF p.4; §B.4 dispersion 1 for the binomial, PDF pp.8-9, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "Rodríguez, Lecture Notes on Generalized Linear Models (Princeton), Ch.6 Multinomial Response Models, §6.2.1 multinomial logits, PDF p.3; §6.5.3 proportional odds, PDF pp.18-19, sha256:f559d07ae73bdf381de5c19a9f0621419c635e5c6495c0135af940ae36807cbb — https://grodri.github.io/glms/notes/c6.pdf"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016; MAS-I reading), canonical link of the binomial is the logit, PDF p.3, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "Frees, Regression Modeling with Actuarial and Financial Applications, Ch.11 Categorical Dependent Variables (author's site), 'Drawbacks of the Linear Probability Model': fitted values outside 0 to 1, heteroscedasticity, residual analysis is meaningless, sha256:542932e8137020ce718aefa8bb27a495a3bbf7e1359af6bf7a1434b6c48fb6e6 — https://users.ssc.wisc.edu/~ewfrees/ActuarialRegression2009/C11Binary.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Logistic Regression.md
---

![[Media/Figures/Logistic_Regression.svg|340]]

A **Logistic Regression** is a [[Generalized Linear Model|generalized linear model]] for a binary response, in which the response $Y_i$ has a [[Binomial Distribution|binomial (Bernoulli) distribution]] with probability of success $\pi_i$ and the [[Link Function|link function]] is the logit. It is a [[Supervised Learning|supervised learning]] method for classifying an observation into one of two classes from its predictors $x_{i1}, \ldots, x_{ip}$.

The odds of success are $\pi_i/(1-\pi_i)$, and the logit is the natural logarithm of the odds. The logit of the probability of success is

> $$\ln\!\left(\frac{\pi_i}{1-\pi_i}\right) = \beta_0 + \beta_1 x_{i1} + \cdots + \beta_p x_{ip}$$

- $\beta_0, \beta_1, \ldots, \beta_p$ are the coefficients, estimated by [[Maximum Likelihood Estimation|maximum likelihood]].

The logit maps a probability in $(0, 1)$ onto the whole real line, so the linear predictor $\eta_i = \beta_0 + \beta_1 x_{i1} + \cdots + \beta_p x_{ip}$ can take any value. Solving for $\pi_i$, the probability of success is

> $$\pi_i = \frac{e^{\eta_i}}{1 + e^{\eta_i}}$$

> $$\pi_i = \frac{1}{1 + e^{-\eta_i}}$$

This inverse of the logit is the logistic function. It maps any value of $\eta_i$ into $(0, 1)$, so every fitted value is a probability. The probit link, the inverse of the standard normal cumulative distribution function, also maps $(0, 1)$ onto the real line and gives similar fitted probabilities. The logit is the canonical link of the binomial distribution, and the [[Dispersion Parameter|dispersion parameter]] of the binomial is fixed at $\phi = 1$.

> [!example]- What is the probability of renewal for a $10\%$ rate increase? {Example}
> A logistic regression for the probability that a policy renews has $\hat\beta_0 = 1.20$ and $\hat\beta_1 = -0.03$, where $x$ is the rate increase in percent.
>
> > [!answer]-
> > - The linear predictor is $\hat\eta = 1.20 - 0.03 \times 10 = 0.90$.
> > - The probability of renewal is $\hat\pi = \frac{1}{1 + e^{-0.90}} = \frac{1}{1.4066} = 0.711$.

## The odds ratio

Exponentiating the logit, the odds of success are

> $$\frac{\pi_i}{1 - \pi_i} = e^{\beta_0}\, e^{\beta_1 x_{i1}} \cdots e^{\beta_p x_{ip}}$$

A one-unit increase in $x_j$, with the other predictors held fixed, multiplies the odds by $e^{\beta_j}$. This factor is the odds ratio of $x_j$.

> [!example]- In the renewal model above, what are the odds of renewal at a $10\%$ increase, and by what factor does each further point change them? {Example}
> - The odds of renewal are $e^{\hat\eta} = e^{0.90} = 2.460$.
> - Each additional percentage point multiplies the odds by $e^{-0.03} = 0.970$, a reduction of $3.0\%$.

Because the model is linear on the log-odds scale, two fitted probabilities at two values of one predictor fix both coefficients. The slope is the change in log-odds divided by the change in $x$.

> [!example]- A logistic regression with one predictor gives fitted probabilities of $0.5$ at $x = 2$ and $0.8$ at $x = 4$. What are $\hat\beta_0$ and $\hat\beta_1$? {Example}
> - At $x = 2$ the log-odds are $\ln(0.5/0.5) = 0$.
> - At $x = 4$ the log-odds are $\ln(0.8/0.2) = \ln 4 = 1.3863$.
> - The slope is $\hat\beta_1 = \frac{1.3863 - 0}{4 - 2} = 0.6931$.
> - The intercept is $\hat\beta_0 = 0 - 2 \times 0.6931 = -1.3863$.
> - The odds ratio is $e^{0.6931} = 2$, so each unit of $x$ doubles the odds of success.

## The linear probability model

The linear probability model fits [[Linear Regression|linear regression]] to a $0/1$ response, so that the probability of success is

> $$\pi_i = \beta_0 + \beta_1 x_{i1} + \cdots + \beta_p x_{ip}$$

It has three drawbacks that the logit link and the binomial distribution remove:

1. Fitted values can fall below 0 or above 1, so they are not always probabilities.
2. The variance of a $0/1$ response is $\pi_i(1 - \pi_i)$, which changes with the mean, so the errors are heteroscedastic.
3. The errors take only two values for each $x_i$, so they are not normal and residual analysis is not meaningful.

## Responses with more than two categories

A response with more than two unordered categories is modelled by [[Multinomial Logistic Regression|multinomial logistic regression]]. A response with ordered categories is modelled by [[Ordinal Logistic Regression|ordinal logistic regression]].

> [!trap] Multiplying the probability by the odds ratio
> The odds ratio $e^{\beta_j}$ multiplies the odds, not the probability. In the renewal model, an $11\%$ rate increase gives odds of $2.460 \times 0.970 = 2.387$ and a probability of $2.387/3.387 = 0.705$. Multiplying the probability instead, $0.711 \times 0.970 = 0.690$, is wrong.
