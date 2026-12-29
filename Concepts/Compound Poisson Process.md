---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:e067f3dac7c65c0d8490083e08e7cf5490b6700493aeb19abce6460e55d449fa
  sources:
    - "Daniel, \"Poisson processes (and mixture distributions)\", CAS Study Note (June 2008) — MAS-I syllabus reading, Def. 1.8 pp.6-7 (S(t), claim sizes iid and independent of N, S = 0 when N = 0), Fact 1.11 p.7 (mean and both forms of the variance), Example 1.12 p.8 (exponential claim sizes, Var[X] = θ²), Fact 1.13 p.9 (thinning: rate πλ), §1.4.2 and Example 1.28 p.14 (sum of two compound Poisson processes: rate λ1 + λ2, claim size a mixture with weights λ1/λ and λ2/λ), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf"
    - "Tse, Nonlife Actuarial Models: Theory, Methods and Evaluation (Cambridge UP, 2009), publisher preview, eq. 1.79 Var(S) = λE(X²) (PDF p.45), Theorem 1.7 sum of independent compound Poisson distributions (PDF p.46), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Poisson Process, 'Compound Poisson Processes' (definition; mean μrt; variance (μ² + σ²)rt), sha256:6c5a27a1dc417fbb651a6271f8bb72c6e6f9790ae3c59c781f8f51c29961afd6 — https://www.randomservices.org/random/poisson/Compound.html"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Poisson Process, 'The Exponential Distribution' (memoryless property), sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slides pp.13-15 (definition, mean, variance λtE[Y²]), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf"
    - "Frees & Johnson (eds.), Loss Data Analytics, Version 1.1 (Aug 2020, open textbook), Ch.5, §5.5.2 (payments under a deductible: Poisson frequency λ Pr(X > d)) and §5.5.3 per-payment amount, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 (PDF p.3) and text references Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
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

> $$\lambda\, P(X > d)$$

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
