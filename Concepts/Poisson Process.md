---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:580eac227aedab096616282c19cfa0aa7a1c07edae3ba3d3568880f15e62b9eb
  sources:
    - "Daniel, Poisson processes (and mixture distributions), CAS Study Note (June 2008; MAS-I reading), Def. & Prop. 1.1-1.2 p.4 (Poisson probabilities, E = Var, independent increments), Def. 1.4 and Example 1.6 pp.5-6 (nth event by t exactly when at least n events by t), Fact 1.13 p.9 (thinning), Fact 1.15 p.9 (sums), Def. & Prop. 1.20 p.11 (gamma mean αθ, variance αθ²), Facts 1.25-1.26 p.13 (increment mean λh; interevent times independent exponential mean 1/λ; nth event time gamma α = n, θ = 1/λ), §1.4.2 p.14 (next event from N_1 with probability λ1/(λ1+λ2)), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Poisson Distribution: N_s given N_t = n is binomial(n, s/t); arrival times given N_t = n are the order statistics of n uniforms on (0, t]; free of the rate, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 The Gamma Distribution: E(T_n) = n/r, var(T_n) = n/r², sha256:bbea5da3e0577d07d2670905b5727657c25b044f8382e17cee3bdfdd723bbe16 — https://www.randomservices.org/random/poisson/Gamma.html"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 Thinning and Superposition: rates pr and (1 - p)r, independent; combined rate r1 + r2, sha256:e07aab3aa8206236541466f57719dcdce9fdf7f1f21a9dd5357d89034cf623ba — https://www.randomservices.org/random/poisson/Splitting.html"
    - "Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slides pp.4-5 Proposition 5.2 (thinning), p.7 (labels of the combined process are iid Bernoulli(λA/(λA+λB))), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf"
    - "Loss Data Analytics (Frees et al., open textbook), ch.8 §8.2.3 Incorporating Exposure, eq. (8.13): Poisson with mean λt, t a length of time or exposure, sha256:ee2d79d134ff0822a15b12237aeab0552fb33d4d3392ca2478de76ae3e4b8799 — https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 PDF p.3; text references PDF p.6 (Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Poisson Process.md
---

![[Media/Figures/Poisson_Process.svg|340]]

A **Poisson Process** with rate $\lambda > 0$ is a [[Counting Process|counting process]] $\{N(t), t \ge 0\}$ in which $N(0) = 0$, the numbers of events in non-overlapping intervals are independent, and the number of events in any interval of length $t$ has a [[Poisson Distribution|Poisson distribution]] with mean $\lambda t$. The probability that $k$ events occur by time $t$ is

> $$P(N(t) = k) = \frac{e^{-\lambda t}(\lambda t)^k}{k!}$$

- $k = 0, 1, 2, \ldots$.

The mean and the variance of the number of events by time $t$ are both

> $$E[N(t)] = \text{Var}(N(t)) = \lambda t$$

- $\lambda$ is the expected number of events per unit of time, so the mean is proportional to the length of the interval.

The same model applies when $t$ measures exposure, such as car-years, rather than time. The expected number of claims is then the rate per unit of exposure multiplied by the exposure.

> [!example]- Claims arrive as a Poisson process at a rate of 2 per month. What is the probability of at least 2 claims in 3 months? {Example}
> - Over $t = 3$ months, the number of claims $N(3)$ is Poisson with mean $\lambda t = 2 \times 3 = 6$.
> - At least 2 claims is the complement of 0 or 1 claim, so $P(N(3) \ge 2) = 1 - P(N(3) = 0) - P(N(3) = 1)$.
> - $P(N(3) = 0) = e^{-6}$ and $P(N(3) = 1) = 6e^{-6}$.
> - The probability of at least 2 claims is $1 - 7e^{-6} = 0.9826$.

## Interarrival times

The [[Interarrival Time|interarrival times]] $T_1, T_2, \ldots$ of a Poisson process are independent, and each has an [[Exponential Distribution|exponential distribution]] with mean $1/\lambda$. The probability that the $n$th interarrival time is greater than $t$ is

> $$P(T_n > t) = e^{-\lambda t}$$

- $T_1$ is the time of the first event, and $T_n$ is the time between the $(n-1)$th and the $n$th events.

The first event occurs after time $t$ exactly when no event occurs by time $t$, so $P(T_1 > t) = P(N(t) = 0)$.

> [!example]- What is the expected time until the first claim, and what is the probability that the first claim arrives after more than half a month? {Example}
> Claims arrive as a Poisson process at a rate of 4 per month.
>
> > [!answer]-
> > - The time of the first claim $T_1$ is exponential with mean $1/\lambda = 1/4$ month.
> > - The probability that the first claim arrives after more than half a month is $P(T_1 > 0.5) = e^{-4 \times 0.5} = e^{-2} = 0.1353$.

## Time of the $n$th event

The time of the $n$th event, $S_n = T_1 + T_2 + \cdots + T_n$, is a sum of $n$ independent exponential interarrival times. It has a [[Gamma|gamma distribution]] with shape $n$ and rate $\lambda$, so its mean is

> $$E[S_n] = \frac{n}{\lambda}$$

and its variance is

> $$\text{Var}(S_n) = \frac{n}{\lambda^2}$$

The $n$th event occurs by time $t$ exactly when at least $n$ events occur by time $t$, so $P(S_n \le t) = P(N(t) \ge n)$.

> [!example]- What is the expected time until the third claim, and what is the probability that the third claim arrives within one month? {Example}
> Claims arrive as a Poisson process at a rate of 4 per month.
>
> > [!answer]-
> > - The expected time until the third claim is $E[S_3] = 3/4 = 0.75$ month.
> > - The third claim arrives within one month exactly when at least 3 claims occur in that month, so $P(S_3 \le 1) = P(N(1) \ge 3)$.
> > - $N(1)$ is Poisson with mean 4, so $P(N(1) \le 2) = e^{-4}(1 + 4 + 8) = 13e^{-4}$.
> > - The probability is $1 - 13e^{-4} = 0.7619$.

## Thinning a Poisson process

Suppose each event of a Poisson process with rate $\lambda$ is classified, independently of all other events, as type 1 with probability $p$ or type 2 with probability $1 - p$. By [[Poisson Thinning|thinning]], the type 1 events form a Poisson process with rate

> $$\lambda_1 = \lambda p$$

The type 2 events form a Poisson process with rate $\lambda_2 = \lambda(1 - p)$, and the two processes are independent of each other.

> [!example]- What is the probability that no claim exceeds the deductible in a year? {Example}
> Claims arrive as a Poisson process at a rate of 10 per year. Each claim independently exceeds the deductible with probability 0.3.
>
> > [!answer]-
> > - The claims that exceed the deductible form a Poisson process with rate $\lambda p = 10 \times 0.3 = 3$ per year.
> > - The probability of no such claim in one year is $e^{-3} = 0.0498$.

## Superposition of Poisson processes

If $N_1(t)$ and $N_2(t)$ are independent Poisson processes with rates $\lambda_1$ and $\lambda_2$, then by [[Poisson Superposition|superposition]] their sum $N_1(t) + N_2(t)$ is a Poisson process with rate

> $$\lambda = \lambda_1 + \lambda_2$$

Each event of the combined process comes from the first process with probability $\lambda_1 / (\lambda_1 + \lambda_2)$, independently of the other events.

> [!example]- What is the probability of no claims in a month, and what is the probability that the next claim is a collision claim? {Example}
> Collision claims arrive at a rate of 3 per month and comprehensive claims at a rate of 2 per month, as independent Poisson processes.
>
> > [!answer]-
> > - All claims together form a Poisson process with rate $\lambda = 3 + 2 = 5$ per month.
> > - The probability of no claims in a month is $e^{-5} = 0.0067$.
> > - The probability that the next claim is a collision claim is $\frac{3}{3 + 2} = 0.6$.

## Conditioning on the number of events

Given that $n$ events occurred by time $t$, the number of events by an earlier time $s$ has a [[Binomial Distribution|binomial distribution]] with $n$ trials and probability $s/t$:

> $$P(N(s) = k \mid N(t) = n) = \binom{n}{k}\left(\frac{s}{t}\right)^k \left(1 - \frac{s}{t}\right)^{n-k}$$

- $s < t$.
- $k = 0, 1, \ldots, n$.

The rate $\lambda$ does not appear in this probability. Given $N(t) = n$, the $n$ event times are distributed as the [[Order Statistics|order statistics]] of $n$ independent random variables, each uniform on $(0, t]$.

> [!example]- Five claims occurred during a year under a Poisson process. What is the probability that exactly 2 of them occurred in the first 3 months? {Example}
> - Given $N(12) = 5$, the number of claims in the first 3 months is binomial with $n = 5$ and probability $3/12 = 0.25$.
> - The probability of exactly 2 is $\binom{5}{2}(0.25)^2(0.75)^3 = 10 \times 0.0625 \times 0.421875 = 0.2637$.

> [!trap] Using the rate for the wrong length of time
> The mean of $N(t)$ is the rate multiplied by the length of the interval, with both in the same unit of time. A rate of 2 claims per month gives a mean of $2 \times 12 = 24$ claims in a year, not 2.
