---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:38a479ebbaa06918f451afd9d7e1e0bdd27c9b434921fcc44b3cead54ad146cd
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Generating Functions, sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html"
    - "SOA, Tables for Exam C (Fall 2009), A.3.2.1 gamma and A.3.3.1 exponential, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "Siegrist (randomservices.org), The Pareto Distribution, sha256:2a199f9981591509d4e19a3350cf139c0dcfd448adbb65bcce0058b7c25a4d8b — https://www.randomservices.org/random/special/Pareto.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Moment Generating Function.md
---

A **Moment Generating Function** of a [[Random Variable|random variable]] $X$ is the [[Expected Value|expected value]] of $e^{tX}$ as a function of the number $t$. For a discrete $X$ with probability function $p(x)$, it is

> $$M_X(t) = E[e^{tX}] = \sum_x e^{tx} p(x)$$

- For a continuous $X$ with [[Probability Density Function (PDF)|density]] $f(x)$, the sum is the integral $\int_{-\infty}^{\infty} e^{tx} f(x)\,dx$.

Every moment generating function has $M_X(0) = 1$. The function is useful when it is finite for every $t$ in some interval around 0. Then it determines the distribution: two random variables with the same moment generating function have the same distribution.

> [!example]- $X$ is 0, 1 or 2 with probabilities 0.5, 0.3 and 0.2. What is its moment generating function? {Example}
> - Each value $x$ gives a term $e^{tx}$ multiplied by its probability.
> - $M_X(t) = 0.5 + 0.3e^{t} + 0.2e^{2t}$.
> - At $t = 0$ it is $0.5 + 0.3 + 0.2 = 1$, as it must be.

## Moments

The $n$th [[Moment|moment]] of $X$ is the $n$th derivative of the function at 0:

> $$E[X^n] = M_X^{(n)}(0)$$

> [!example]- $M_X(t) = 0.5 + 0.3e^{t} + 0.2e^{2t}$. What are the mean and variance of $X$? {Example}
> - $M_X'(t) = 0.3e^{t} + 0.4e^{2t}$, so $E[X] = M_X'(0) = 0.7$.
> - $M_X''(t) = 0.3e^{t} + 0.8e^{2t}$, so $E[X^2] = M_X''(0) = 1.1$.
> - The [[Variance|variance]] is $1.1 - 0.7^2 = 0.61$.

The logarithm is often quicker. With $K_X(t) = \ln M_X(t)$, the mean is $K_X'(0)$ and the variance is $K_X''(0)$.

## Common distributions

| Distribution | $M_X(t)$ | Finite for |
| :--- | :--- | :--- |
| [[Binomial Distribution\|Binomial]], $n$ trials with probability $p$ | $(1 - p + pe^{t})^n$ | all $t$ |
| [[Poisson Distribution\|Poisson]], mean $\lambda$ | $e^{\lambda(e^{t} - 1)}$ | all $t$ |
| [[Exponential Distribution\|Exponential]], mean $\theta$ | $(1 - \theta t)^{-1}$ | $t < 1/\theta$ |
| [[Gamma\|Gamma]], shape $\alpha$ and scale $\theta$ | $(1 - \theta t)^{-\alpha}$ | $t < 1/\theta$ |
| [[Normal Distribution\|Normal]], mean $\mu$ and variance $\sigma^2$ | $e^{\mu t + \sigma^2 t^2/2}$ | all $t$ |

Some distributions have no moment generating function for any $t > 0$. The [[Tail Weight#Existence of the moment generating function|heavy-tailed]] Pareto and lognormal are two.

> [!example]- $X$ has $M_X(t) = e^{3(e^{t} - 1)}$. What is $P(X = 0)$? {Example}
> - The function is the Poisson's, with $\lambda = 3$, so $X$ is Poisson with mean 3.
> - $P(X = 0) = e^{-3} = 0.0498$.

## Linear transformations

If $a$ and $b$ are constants, the moment generating function of $aX + b$ is

> $$M_{aX+b}(t) = e^{bt} M_X(at)$$

> [!example]- A loss $X$ is exponential with mean 100. Inflation raises every loss by 10%. What is the distribution of $1.1X$? {Example}
> - $M_X(t) = (1 - 100t)^{-1}$.
> - $M_{1.1X}(t) = M_X(1.1t) = (1 - 110t)^{-1}$.
> - This is the exponential's function with mean 110.

## Sums of independent random variables

If $X$ and $Y$ are [[Independent Random Variables|independent]], the moment generating function of their sum is the product

> $$M_{X+Y}(t) = M_X(t)\,M_Y(t)$$

> [!example]- $X$ and $Y$ are independent and normal, with means 10 and 20 and variances 9 and 16. What is the distribution of $X + Y$? {Example}
> - $M_X(t) = e^{10t + 9t^2/2}$ and $M_Y(t) = e^{20t + 16t^2/2}$.
> - Their product is $e^{30t + 25t^2/2}$.
> - So $X + Y$ is normal with mean 30 and variance 25.

## Joint moment generating function

For two random variables, the joint moment generating function takes one number for each:

> $$M_{X,Y}(s,t) = E\big[e^{sX + tY}\big]$$

Setting one of the numbers to 0 leaves the other variable's own function: $M_{X,Y}(s,0) = M_X(s)$. A [[Moments for Joint Distributions|joint moment]] is a mixed partial derivative at $(0,0)$:

> $$E[XY] = \left.\frac{\partial^2}{\partial s\,\partial t} M_{X,Y}(s,t)\right|_{s=t=0}$$

When the joint function is finite around $(0,0)$, $X$ and $Y$ are independent exactly when it is the product $M_X(s)\,M_Y(t)$.

> [!example]- $M_{X,Y}(s,t) = 0.4 + 0.2e^{s} + 0.1e^{t} + 0.3e^{s+t}$. What is $\text{Cov}(X, Y)$? {Example}
> - The mixed derivative is $0.3e^{s+t}$, so $E[XY] = 0.3$.
> - $M_X(s) = M_{X,Y}(s,0) = 0.5 + 0.5e^{s}$, so $E[X] = 0.5$.
> - $M_Y(t) = M_{X,Y}(0,t) = 0.6 + 0.4e^{t}$, so $E[Y] = 0.4$.
> - The [[Covariance|covariance]] is $0.3 - (0.5)(0.4) = 0.1$.
> - It isn't 0, so $X$ and $Y$ are not independent.

> [!trap] Multiplying when the variables are the same
> $X_1 + X_2$ for two independent copies of $X$ has the function $M_X(t)^2$. The doubled variable $2X$ has $M_X(2t)$. They are different distributions.
