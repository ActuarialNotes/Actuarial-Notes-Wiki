---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:30c8a6717986efbf5a4ee19e1148de74e64c6f0c4e2bcf7d290fa90996dd5cbc
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Conditional Expected Value, var(Y|X) = E(Y^2|X) - [E(Y|X)]^2; var(Y) = E[var(Y|X)] + var[E(Y|X)]; E(Y) = E[E(Y|X)]; mixtures E(X_N) = sum p_n mu_n; random sums E(Y_N|N) = N mu, var(Y_N|N) = N sigma^2, var(Y_N) = E(N) sigma^2 + var(N) mu^2, HTML fetched 2026-12-19, sha256:23e328f9ee55e32522905aba62841f2920eef0d32fb68d7fbb1f4e0b0eaf62f6 — https://www.randomservices.org/random/expect/Conditional.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.3 Conditioning and Independence, conditional expectation E[X|Y=y] with the conditional PMF, HTML fetched 2027-01-02, sha256:be6e99e9f80de9d5667b47fd5fe9f10e6474345b96e03b50f578e7869d11fd42 — https://www.probabilitycourse.com/chapter5/5_1_3_conditioning_independence.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), The Poisson Distribution, E(N) = var(N) = a, HTML fetched 2026-12-19, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), The Exponential Distribution, E(X) = 1/r, var(X) = 1/r^2, HTML fetched 2026-12-19, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "Frees et al., Loss Data Analytics (OpenActTexts), Ch. 5 Aggregate Loss Models, §5.3 S_N = X_1 + ... + X_N; compound Poisson Var(S_N) = lambda E(X^2), HTML fetched 2026-12-19, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.3 Variance, indicator variables: X^2 = X since X only takes values 0 and 1, so E(X^2) = E(X) = P(X = 1) = p and var(X) = p - p^2 = p(1-p), HTML fetched 2027-01-02, sha256:f0c1c5b0b4846e96d07f956599d1a428069c9402f2481a9e9ab3d6ca123f02bf — https://www.randomservices.org/random/expect/Variance.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Variance for Conditional and Marginal Distributions.md
---

![[Media/Figures/Variance_for_Conditional_and_Marginal_Distributions.svg|340]]

**Variance for Conditional and Marginal Distributions** is the variance of a random variable within a [[Conditional Probability Function|conditional distribution]], and how it combines into the variance of the [[Marginal Probability Function|marginal distribution]]. The conditional variance of $Y$ given $X = x$ is the variance of the conditional distribution of $Y$:

> $$
> \begin{aligned}
> &\text{Var}(Y \mid X = x) \\
> &\quad = E[Y^2 \mid X = x] \\
> &\quad\quad - \big(E[Y \mid X = x]\big)^2
> \end{aligned}
> $$

- $E[Y \mid X = x]$ and $E[Y^2 \mid X = x]$ are the mean and second moment of the conditional distribution.
- They are calculated with the conditional probabilities $P(Y = y \mid X = x)$ in place of $P(Y = y)$.

> [!example]- A policyholder's numbers of auto claims $X$ and home claims $Y$ in a year have the joint probabilities below. What is $\text{Var}(Y \mid X = 1)$? {Example}
> | $X$ \ $Y$ | 0 | 1 | 2 |
> | --- | --- | --- | --- |
> | 0 | 0.36 | 0.18 | 0.06 |
> | 1 | 0.10 | 0.20 | 0.10 |
>
> - The $X = 1$ row adds to $P(X = 1) = 0.40$. Dividing the row by 0.40 gives the conditional probabilities 0.25, 0.50 and 0.25.
> - $E[Y \mid X = 1]$ is $0.50 + 2(0.25) = 1.0$.
> - $E[Y^2 \mid X = 1]$ is $0.50 + 4(0.25) = 1.5$.
> - $\text{Var}(Y \mid X = 1)$ is $1.5 - 1.0^2 = 0.5$.

## A random variable that is 0 or 1

If $Y$ takes only the values 0 and 1, then $Y^2 = Y$. Its second moment, conditional or not, equals its mean:

> $$E[Y^2] = E[Y] = P(Y = 1)$$

> [!example]- A policy has a claim with probability 0.1. Let $Y$ be 1 if it has a claim and 0 if not. What is $\text{Var}(Y)$? {Example}
> - $E[Y^2] = E[Y] = P(Y = 1) = 0.1$.
> - $\text{Var}(Y)$ is $0.1 - 0.1^2 = 0.09$.

## The law of total expectation

The **law of total expectation** gives the marginal mean as the average of the conditional means:

> $$E[Y] = E\big[E[Y \mid X]\big]$$

- $E[Y \mid X]$ is a random variable, a function of $X$. It takes the value $E[Y \mid X = x]$ with probability $P(X = x)$.

> [!example]- For the auto and home claims above, $E[Y \mid X = 0] = 0.5$ and $E[Y \mid X = 1] = 1.0$. What is $E[Y]$? {Example}
> - $P(X = 0) = 0.60$ and $P(X = 1) = 0.40$.
> - $E[Y]$ is $0.60(0.5) + 0.40(1.0)$, which is 0.70.

## The law of total variance

The **law of total variance** gives the marginal variance in two pieces:

> $$
> \begin{aligned}
> \text{Var}(Y) &= E\big[\text{Var}(Y \mid X)\big] \\
> &\quad + \text{Var}\big(E[Y \mid X]\big)
> \end{aligned}
> $$

- $E[\text{Var}(Y \mid X)]$ is the average of the conditional variances, weighted by the probabilities of $X$.
- $\text{Var}(E[Y \mid X])$ is the variance of the conditional means.

When a count $N$ is [[Poisson Distribution|Poisson]] with a mean $\Lambda$ that is itself random, $E[N \mid \Lambda]$ and $\text{Var}(N \mid \Lambda)$ both equal $\Lambda$. So $\text{Var}(N) = E[\Lambda] + \text{Var}(\Lambda)$.

> [!example]- What is the variance of the number of claims on a policy chosen at random? {Example}
> 70% of policies are Type A and 30% are Type B. A policy's number of claims is Poisson with mean 1 for Type A and mean 3 for Type B.
>
> > [!answer]-
> > - The Poisson mean $\Lambda$ is 1 with probability 0.7 and 3 with probability 0.3.
> > - $E[\Lambda]$ is $0.7(1) + 0.3(3) = 1.6$.
> > - $E[\Lambda^2]$ is $0.7(1) + 0.3(9) = 3.4$.
> > - $\text{Var}(\Lambda)$ is $3.4 - 1.6^2 = 0.84$.
> > - $\text{Var}(N)$ is $1.6 + 0.84 = 2.44$.

> [!trap] Stopping at one piece
> The average of the conditional variances, 1.6 here, is only the spread within each type. The variance of the conditional means, 0.84, is only the spread between the types. The variance of $N$ is their sum, 2.44.

A population made of types, as here, is a [[Mixture Distribution|mixture]]. Any probability or moment of a member chosen at random is the average of the types' values, weighted by the types' probabilities, as in $E[N^2] = \sum_i P(\text{type } i)\,E[N^2 \mid \text{type } i]$.

## Variance of a random sum

An aggregate loss $S = X_1 + \cdots + X_N$ adds a random number $N$ of claims, each with mean $\mu$ and variance $\sigma^2$, independent of each other and of $N$. Given $N$, $E[S \mid N] = N\mu$ and $\text{Var}(S \mid N) = N\sigma^2$, so the law of total variance gives

> $$\text{Var}(S) = E[N]\,\sigma^2 + \text{Var}(N)\,\mu^2$$

When $N$ is Poisson with mean $\lambda$, $E[N] = \text{Var}(N) = \lambda$, so the variance of this [[Compound Poisson Process|compound Poisson]] sum is $\text{Var}(S) = \lambda\,E[X^2]$, where $E[X^2] = \sigma^2 + \mu^2$ is the second moment of a claim.

> [!example]- What is the standard deviation of aggregate claims? {Example}
> The number of claims is Poisson with mean 3. Claim sizes are exponential with mean 100, independent of each other and of the number of claims.
>
> > [!answer]-
> > - An exponential claim with mean 100 has $\mu = 100$ and $\sigma^2 = 100^2 = 10{,}000$.
> > - A Poisson count has $E[N] = \text{Var}(N) = 3$.
> > - $\text{Var}(S)$ is $30{,}000 + 30{,}000 = 60{,}000$.
> > - The standard deviation is $\sqrt{60{,}000} \approx 244.9$.
