---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:bd213090fb5f0036d7104f5710e5b3278c2915d6dc2b1dcc68aeb4a70143a50c
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random: Random Samples, Introduction, §5.1: random sample = independent and identically distributed sequence; a statistic is a function of the data, sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html"
    - "Siegrist, Random: Maximum Likelihood, §6.3: likelihood of a random sample is the product of the densities; Poisson MLE = sample mean; uniform[0,h]: E(X_(n)) = nh/(n+1), (n+1)X_(n)/n unbiased, 2M unbiased; uniform[a,a+1]: any statistic in [X_(n)−1, X_(1)] is an MLE, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Siegrist, Random: Order Statistics, §5.6: F_n(x) = F(x)^n, F_1(x) = 1 − [1 − F(x)]^n; X_(k) ≤ x exactly when at least k observations are ≤ x, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Siegrist, Random: Estimators, §6.1: unbiased = E(U) = θ for all θ; mse = var + bias²; for unbiased estimators mse = variance, prefer the smaller variance; E(M) = μ, var(M) = σ²/n; W² and S² unbiased for σ², sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random: The Sample Variance, §5.5: E(W²) = σ² with μ known; divisor n − 1 gives E(S²) = σ², sha256:452e2841007fad173229a9bb069a4acdda8e0d0bc6c1632f7239ef585248b0c6 — https://www.randomservices.org/random/sample/Variance.html"
    - "Frees et al., Loss Data Analytics, Ch. 3, §3.5.2.2–3.5.2.3: policy limit = right censoring; deductible = left truncation, with contribution f(x)/S(d), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Random Sample.md
---

A **Random Sample** of size $n$ from a distribution is a set of $n$ [[Independent and Identically Distributed|independent and identically distributed]] random variables $X_1, \ldots, X_n$, each with that distribution. The observed values $x_1, \ldots, x_n$ are the data. If each $X_i$ has density $f(x)$, the joint density of the random sample is

> $$f(x_1, x_2, \ldots, x_n) = f(x_1) \times f(x_2) \times \cdots \times f(x_n)$$

For a discrete distribution, $f(x)$ is the probability function and the product is the joint probability function. Because the observations are independent, the probability that every observation satisfies a condition is the product of the probabilities that each one does.

> [!example]- Three claims are a random sample from an exponential distribution with mean 100. What is the probability that all three claims exceed 50? {Example}
> - For one claim, $P(X > 50) = e^{-50/100} = e^{-0.5}$.
> - The three claims are independent, so the probability that all three exceed 50 is the product of the three probabilities.
> - The probability is $\left(e^{-0.5}\right)^3 = e^{-1.5} = 0.2231$.

## The largest and smallest observations

The largest observation $X_{(n)}$ is at most $x$ exactly when every observation is at most $x$. If each observation has cdf $F(x)$, the cdf of the largest observation is

> $$P(X_{(n)} \le x) = F(x)^n$$

The smallest observation $X_{(1)}$ is greater than $x$ exactly when every observation is greater than $x$, so

> $$P(X_{(1)} > x) = \bigl(1 - F(x)\bigr)^n$$

The other [[Order Statistics|order statistics]] $X_{(k)}$ are found by counting how many observations fall at or below $x$.

> [!example]- What is the probability that the largest loss is at most 900, and what is the probability that the smallest loss exceeds 200? {Example}
> Four losses are a random sample from a uniform distribution on $(0, 1{,}000)$.
>
> > [!answer]-
> > - For one loss, $F(900) = 0.9$, so $P(X_{(4)} \le 900) = 0.9^4 = 0.6561$.
> > - For one loss, $1 - F(200) = 0.8$, so $P(X_{(1)} > 200) = 0.8^4 = 0.4096$.

## Statistics computed from a random sample

The [[Sample Mean|sample mean]] $\bar{X}$ estimates the mean $\mu$ of the distribution, and the [[Sample Variance|sample variance]] $S^2$ estimates its variance $\sigma^2$. Each is a [[Statistics|statistic]], a random variable whose distribution is its [[Sampling Distribution|sampling distribution]].

> [!trap] Treating incomplete data as a random sample
> Claims recorded only above a deductible come from the conditional distribution of $X$ given $X > d$, so they are [[Truncation|truncated]]. Claims capped at a policy limit are [[Censoring|censored]]. Using $f(x)$ in the product for such data gives the wrong joint density.
