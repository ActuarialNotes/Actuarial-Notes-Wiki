---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:56925b07cbc9200fe18747fdb93d52e32c51727d5fbb839e03705671aa1bb374
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B task 8 (PDF p.4, mean square error as an estimator criterion); James et al. Ch 2 on Domain C (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, §6.1 Estimators, bias(U) = E(U) − θ, mse(U) = E[(U − θ)²] = var(U) + bias²(U), equal to the variance when unbiased; smaller-variance preference for unbiased estimators, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, §6.2 The Method of Moments, normal case: S² unbiased, T² (divisor n) has the smaller mean square error; mse(T²) = (2n − 1)σ⁴/n², sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators, normal case var(S²) = 2σ⁴/(n − 1), sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), (2.1) PDF p.27; (2.5)-(2.6) training and test MSE PDF pp.40-41; (2.7) and 'can never lie below Var(ε)' PDF p.45, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mean Square Error.md
---

![[Media/Figures/Mean_Square_Error.svg|340]]

The **Mean Square Error** of an [[Estimator|estimator]] $\hat{\theta}$ of a parameter $\theta$ is the expected squared difference between the estimator and the parameter. The mean square error, $\text{MSE}(\hat{\theta})$, is

> $$\text{MSE}(\hat{\theta}) = E\left[(\hat{\theta} - \theta)^2\right]$$

Expanding the square, the mean square error is the variance of the estimator plus the square of its [[Bias|bias]]:

> $$\text{MSE}(\hat{\theta}) = \text{Var}(\hat{\theta}) + \left[\text{Bias}(\hat{\theta})\right]^2$$

- $\text{Bias}(\hat{\theta}) = E[\hat{\theta}] - \theta$ is the bias of $\hat{\theta}$.

For an [[Unbiasedness|unbiased]] estimator the bias is 0, so the mean square error equals the variance.

> [!example]- Estimator A of $\theta$ is unbiased with variance 100. Estimator B has bias $-4$ and variance 50. What is the mean square error of each? {Example}
> - The mean square error of A is $100 + 0^2 = 100$.
> - The mean square error of B is $50 + (-4)^2 = 66$.

## Comparing estimators by mean square error

Of two estimators of the same parameter, the one with the smaller mean square error is preferred, and two estimators with nearly equal mean square errors are about equally good. A biased estimator can have a smaller mean square error than an unbiased one when its variance is smaller by more than its squared bias, as estimator B is above.

For a normal sample of size $n$, the sample variance $S^2$ divides the sum of squared deviations by $n - 1$ and is unbiased. Its mean square error is

> $$\text{MSE}(S^2) = \frac{2\sigma^4}{n-1}$$

The estimator $\hat{\sigma}^2$ that divides by $n$ has [[Bias#Bias of the variance estimator that divides by the sample size|bias]] $-\sigma^2/n$, and its mean square error is

> $$\text{MSE}(\hat{\sigma}^2) = \frac{(2n-1)\sigma^4}{n^2}$$

For every $n \ge 2$, the biased estimator $\hat{\sigma}^2$ has the smaller mean square error.

> [!example]- A normal sample of size 10 is drawn from a population with variance 4. Which of $S^2$ and $\hat{\sigma}^2$ has the smaller mean square error? {Example}
> - The mean square error of $S^2$ is $2 \times 16/9 = 3.556$.
> - The variance of $\hat{\sigma}^2$ is $2 \times 9 \times 16/100 = 2.88$, and its bias is $-4/10 = -0.4$.
> - The mean square error of $\hat{\sigma}^2$ is $2.88 + 0.16 = 3.04$, which equals $19 \times 16/100$.
> - The biased estimator $\hat{\sigma}^2$ has the smaller mean square error.

## Mean square error of a prediction

In [[Statistical Learning|statistical learning]] the target is a response $y_i$ rather than a parameter. The mean square error of a fitted model on $n$ observations is

> $$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i - \hat{y}_i)^2$$

- $\hat{y}_i$ is the fitted value for observation $i$.

On the observations used to fit the model it is the training MSE, and on observations not used to fit it the test MSE ([[Test Error|test error]]). The mean square error of a forecast is the same average, taken over the squared forecast errors. For a model $Y = f(X) + \varepsilon$ fitted as $\hat{f}$, the expected test MSE at a new point $x_0$ is

> $$
> \begin{aligned}
> E\left[(y_0 - \hat{f}(x_0))^2\right] &= \text{Var}(\hat{f}(x_0)) \\
> &\quad + \left[\text{Bias}(\hat{f}(x_0))\right]^2 \\
> &\quad + \text{Var}(\varepsilon)
> \end{aligned}
> $$

- $\text{Var}(\varepsilon)$ is the irreducible error, the variance of the error term that no model of $f$ can predict.

The expected test MSE is never below $\text{Var}(\varepsilon)$, however flexible the model. The first two terms are governed by the [[Bias-Variance Tradeoff|bias-variance tradeoff]].

> [!example]- A model fitted to three observations $y = 3, 5, 7$ gives fitted values $\hat{y} = 4, 5, 6$. What is the training MSE? {Example}
> - The residuals are $-1$, 0 and 1.
> - Their squares sum to 2.
> - The training MSE is $2/3 = 0.6667$.

> [!trap] Comparing biased estimators by their variances
> The smaller variance means the smaller mean square error only when both estimators are unbiased. An estimator with variance 10 and bias 10 has a mean square error of $10 + 100 = 110$, larger than the 100 of an unbiased estimator with variance 100.
