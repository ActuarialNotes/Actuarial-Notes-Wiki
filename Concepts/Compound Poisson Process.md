---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:b6692029e40a71ac87cda51817f4ab56bc68a6e43f16ea4fd20b1fda4ae09ee0
  sources:
    - "Siegrist, Random, poisson/Splitting, type 1 points form a Poisson process with rate pr, sha256:e07aab3aa8206236541466f57719dcdce9fdf7f1f21a9dd5357d89034cf623ba — https://www.randomservices.org/random/poisson/Splitting.html"
    - "Loss Data Analytics, Ch. Aggregate Loss Models, 5.5.2, number of payments, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Compound Poisson Process.md
---

![[Media/Figures/Compound_Poisson_Process.svg|340]]

A **Compound Poisson Process** is a [[Stochastic Processes|stochastic process]] $\{S(t), t \ge 0\}$ that adds a random amount for each event of a [[Poisson Process|Poisson process]]. If claims occur as a Poisson process $N(t)$ with rate $\lambda$ and the $i$th claim has size $X_i$, then the aggregate loss by time $t$ is

> $$S(t) = \sum_{i=1}^{N(t)} X_i$$

- The claim sizes $X_1, X_2, \ldots$ are independent and identically distributed, and they are independent of $N(t)$.
- $S(t) = 0$ when $N(t) = 0$.

The compound Poisson process is the process form of the [[Aggregate Loss Model|aggregate loss model]], with a Poisson number of claims. Let $X$ be a random variable with the common distribution of the claim sizes. The mean of the aggregate loss is

> $$E[S(t)] = \lambda t\, E[X]$$

The variance of an aggregate loss with $N(t)$ independent of the claim sizes is

> $$\text{Var}(S(t)) = E[N(t)]\,\text{Var}(X) + \text{Var}(N(t))\,(E[X])^2$$

Because $E[N(t)] = \text{Var}(N(t)) = \lambda t$, the variance of a compound Poisson process simplifies to

> $$\text{Var}(S(t)) = \lambda t\, E[X^2]$$

- $E[X^2]$ is the second moment of the claim size, which equals $\text{Var}(X) + (E[X])^2$.

> [!example]- What are the mean and the standard deviation of the aggregate loss in one year? {Example}
> Claims arrive as a Poisson process at a rate of 50 per year. Claim sizes are exponential with mean 2,000.
>
> > [!answer]-
> > - For an [[Exponential Distribution|exponential distribution]] with mean $\theta = 2{,}000$, $E[X] = 2{,}000$ and $E[X^2] = 2\theta^2 = 8{,}000{,}000$.
> > - The mean of the aggregate loss is $E[S(1)] = 50 \times 2{,}000 = 100{,}000$.
> > - The variance of the aggregate loss is $\text{Var}(S(1)) = 50 \times 8{,}000{,}000 = 400{,}000{,}000$.
> > - The standard deviation of the aggregate loss is $\sqrt{400{,}000{,}000} = 20{,}000$.

## Aggregate payments with a deductible

With an ordinary [[Deductible|deductible]] $d$, only the claims with $X > d$ produce a payment. By [[Poisson Thinning|thinning]], these claims form a Poisson process with rate

> $$\text{Rate of payments} = \lambda\, P(X > d)$$

The payment on each such claim is $X - d$, given $X > d$. The aggregate payments therefore form a compound Poisson process with this rate, and its mean and variance follow from the formulas above with the payment in place of $X$.

> [!example]- What are the mean and the variance of the aggregate payments in one year? {Example}
> Claims arrive as a Poisson process at a rate of 50 per year, and claim sizes are exponential with mean 2,000. Each claim is subject to a deductible of 1,000.
>
> > [!answer]-
> > - The rate of claims above the deductible is $50\,P(X > 1{,}000) = 50\,e^{-1{,}000/2{,}000} = 30.33$ per year.
> > - Because the exponential distribution is memoryless, the payment $X - 1{,}000$ given $X > 1{,}000$ is exponential with mean 2,000.
> > - The mean of the aggregate payments is $30.33 \times 2{,}000 = 60{,}653$.
> > - The second moment of a payment is $2 \times 2{,}000^2 = 8{,}000{,}000$, so the variance of the aggregate payments is $30.33 \times 8{,}000{,}000 = 242{,}612{,}264$.

## Sum of independent compound Poisson processes

If $S_1(t)$ and $S_2(t)$ are independent compound Poisson processes with rates $\lambda_1$ and $\lambda_2$, then their sum is a compound Poisson process with rate

> $$\lambda = \lambda_1 + \lambda_2$$

A claim of the combined process has the claim size distribution of the first process with probability $\lambda_1 / \lambda$ and that of the second process with probability $\lambda_2 / \lambda$.

> [!example]- What is the mean claim size of the combined process, and what is the mean aggregate loss in one year? {Example}
> Physical damage claims arrive at a rate of 30 per year with mean size 1,000. Liability claims arrive at a rate of 10 per year with mean size 5,000. The two are independent compound Poisson processes.
>
> > [!answer]-
> > - The combined process has rate $\lambda = 30 + 10 = 40$ per year.
> > - A claim is a physical damage claim with probability $30/40 = 0.75$ and a liability claim with probability $10/40 = 0.25$.
> > - The mean claim size is $0.75 \times 1{,}000 + 0.25 \times 5{,}000 = 2{,}000$.
> > - The mean aggregate loss in one year is $40 \times 2{,}000 = 80{,}000$.

> [!trap] Using the variance of the claim size instead of its second moment
> The variance of a compound Poisson process is the expected number of claims multiplied by $E[X^2]$, not by $\text{Var}(X)$. With 50 claims a year and exponential claim sizes with mean 2,000, $\lambda\,\text{Var}(X)$ gives $200{,}000{,}000$, but the correct variance is $\lambda\,E[X^2] = 400{,}000{,}000$.
