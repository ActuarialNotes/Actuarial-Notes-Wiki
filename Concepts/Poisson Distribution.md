---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:3883c80f0b711c7230b0a3494547182c846157f26e982697b06f7c3f47a1e2fb
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: pmf e^{-a}a^n/n!; g(n-1) < g(n) iff n < a; single mode floor(a), modes a-1 and a for whole a; E = var = rt; sums of independent Poissons; P(N_s = k | N_t = n) binomial(n, s/t); infinitely divisible; binomial(n, p_n) to Poisson(a) when np_n -> a; normal rule of thumb, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.5 Thinning and Combining: type-1 points form a Poisson process with rate pr, sha256:e07aab3aa8206236541466f57719dcdce9fdf7f1f21a9dd5357d89034cf623ba — https://www.randomservices.org/random/poisson/Splitting.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 4.6 Generating Functions: P(N even) = [1 + P(-1)]/2; Poisson P(N even) = (1 + e^{-2a})/2, sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.4 The Poisson Distribution: independent Poisson(a) and Poisson(b) sum to Poisson(a + b); conditional binomial with probability a/(a + b), read 2027-01-02, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Poisson Distribution.md
---

![[Media/Figures/Poisson_Distribution.svg|340]]

A **Poisson Distribution** is the distribution of the number of events in a fixed interval, when events occur independently at a [[Poisson Process|constant average rate]]. If the number of events $X$ has mean $\lambda$, the probability of $k$ events is

> $$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$

- $k = 0, 1, 2, \ldots$.
- $\lambda > 0$.

The probability of no events is $P(X = 0) = e^{-\lambda}$.

> [!example]- Claims arrive at an average of 3 per month. What is the probability of at least 2 claims in a month? {Example}
> - The monthly count $X$ is Poisson with $\lambda = 3$.
> - "At least 2" has infinitely many terms, so use the complement.
> - $P(X = 0) = e^{-3} = 0.0498$.
> - $P(X = 1) = 3e^{-3} = 0.1494$.
> - $P(X \ge 2) = 1 - 0.0498 - 0.1494 = 0.8009$.

![[Media/Poisson_pmf.svg|500]]

## Mean and variance

The mean and the variance of a Poisson random variable are both $\lambda$:

> $$E[X] = \text{Var}(X) = \lambda$$

> [!example]- The number of claims is Poisson with variance 4. What is the probability of no claims? {Example}
> - The variance equals the mean, so $\lambda = 4$.
> - $P(X = 0) = e^{-4} = 0.0183$.

## Successive probabilities

Each probability is the one before it times $\lambda/k$:

> $$P(X = k) = \frac{\lambda}{k}\,P(X = k - 1)$$

The probabilities rise while $\lambda/k > 1$. So the most likely count, the [[Mode|mode]], is the whole-number part of $\lambda$, and it need not equal the mean. When $\lambda$ is a whole number, $\lambda - 1$ and $\lambda$ tie.

> [!example]- Claims are Poisson with mean 3. What are $P(X = k)$ for $k = 0$ to 5, and which count is most likely? {Example}
> Each probability is the one before it times $3/k$:
>
> | $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
> | --- | --- | --- | --- | --- | --- | --- |
> | $P(X = k)$ | 0.0498 | 0.1494 | 0.2240 | 0.2240 | 0.1680 | 0.1008 |
>
> - $P(X = 3) = 0.2240 \times 3/3$, so 2 and 3 tie.
> - The most likely counts are 2 and 3.

## Finding the mean from the probability of no events

Since $P(X = 0) = e^{-\lambda}$, a given probability of no events fixes the mean:

> $$\lambda = -\ln P(X = 0)$$

> [!example]- 5% of months have no claims, and the monthly count is Poisson. What is the mean number of claims per month? {Example}
> - $e^{-\lambda} = 0.05$.
> - $\lambda = -\ln 0.05 = 3.00$.

A condition between two other probabilities is an equation in $\lambda$ too. A root with $\lambda \le 0$ is rejected, because $\lambda$ must be positive.

> [!example]- A Poisson count has $P(X = 2) = 3P(X = 4)$. What is its mean? {Example}
> - Write both sides with the formula and cancel $e^{-\lambda}$: $\frac{\lambda^2}{2} = \frac{3\lambda^4}{24}$.
> - So $\lambda^2 = 4$, with roots $2$ and $-2$.
> - The mean must be positive, so $\lambda = 2$.

> [!trap] "Half as likely" is not half the mean
> "Portfolio B is half as likely to have no claims as A" means $e^{-\lambda_B} = 0.5\,e^{-\lambda_A}$. With $\lambda_A = 2$, it gives $\lambda_B = 2 + \ln 2 = 2.69$, not 1.

## Sums of independent Poisson counts

If $X_1$ and $X_2$ are independent Poisson counts with means $\lambda_1$ and $\lambda_2$, their sum is a Poisson count whose mean is the sum of theirs:

> $$X_1 + X_2 \sim \text{Poisson}(\lambda_1 + \lambda_2)$$

A count over $t$ units of time, at a rate of $\lambda$ per unit, is Poisson with mean $\lambda t$.

Given their sum $y$, the count $X_1$ is [[Binomial Distribution|binomial]] with $y$ trials:

> $$
> \begin{aligned}
> & P(X_1 = k \mid X_1 + X_2 = y) \\
> & \quad = \binom{y}{k}\,p^k(1 - p)^{y - k} \\
> & \text{where } p = \frac{\lambda_1}{\lambda_1 + \lambda_2}
> \end{aligned}
> $$

- $k = 0, 1, \ldots, y$.

So given that $n$ independent Poisson counts with a common mean add to $y$, each count is binomial with $y$ trials and probability $1/n$.

A Poisson count also splits into Poisson counts. If each of the $X$ events is, independently, of a given type with probability $p$, the number of events of that type is Poisson with mean $\lambda p$. This is [[Poisson Thinning|Poisson thinning]].

> [!example]- A driver has claims at a Poisson rate of 0.2 per year. What is the probability of no claims in 5 years? {Example}
> - The 5-year count is Poisson with mean $0.2 \times 5 = 1$.
> - $P(X = 0) = e^{-1} = 0.3679$.

## Even and odd counts

Adding the series $e^{\lambda} = \sum_n \lambda^n/n!$ and $e^{-\lambda} = \sum_n (-\lambda)^n/n!$ cancels the odd terms, so the even terms sum to $\sum_k \lambda^{2k}/(2k)! = (e^{\lambda} + e^{-\lambda})/2 = \cosh\lambda$. Summing the pmf over even $n$ then gives the probability of an even count:

> $$P(X \text{ even}) = e^{-\lambda}\cosh\lambda$$

> $$P(X \text{ even}) = \frac{1 + e^{-2\lambda}}{2}$$

The probability of an odd count is $1 - P(X \text{ even}) = \frac{1 - e^{-2\lambda}}{2}$.

> [!example]- Claims are Poisson with mean 1. What is the probability of an even number of claims? {Example}
> - $P(X \text{ even}) = \frac{1 + e^{-2}}{2} = 0.5677$.
> - Zero claims counts as even, and it alone has probability $e^{-1} = 0.3679$.

## Approximating a binomial count

When the number of trials $n$ is large and the success probability $p$ is small, a [[Binomial Distribution|binomial]] count is approximately Poisson with mean

> $$\lambda = np$$

> [!example]- 200 policies each have a claim with probability 0.01, independently. What is the probability of at least 2 claims? {Example}
> - The count is binomial with $n = 200$ and $p = 0.01$, so use $\lambda = 2$.
> - $P(X \ge 2) \approx 1 - e^{-2} - 2e^{-2} = 0.5940$.
> - The exact binomial probability is 0.5954.
