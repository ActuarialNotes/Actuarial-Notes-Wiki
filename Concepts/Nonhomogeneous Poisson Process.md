---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:3879676832d717c313be8f55e7462923e93250b3dc988a3e1b5981f621f6c0ae
  sources:
    - "Daniel, Poisson processes (and mixture distributions), CAS Study Note (June 2008; MAS-I reading), Def. & Prop. 1.1-1.2 p.4 (N(0) = 0, independent increments, increment Poisson with mean ∫λ, mean-value function m, E = Var), Example 1.7 p.6 (Pr[T(x) > t] = exp(-∫λ); λ as force of mortality / intensity), Fact 1.13 p.9 and §1.4.3, Example 1.29 pp.14-15 (thinning a homogeneous process with π(t) gives rate π(t)λ), §1.4.1 p.13 (constant rate: mean λh), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.13 Nonhomogeneous Poisson Processes: E = Var = m(A); equal-length sets share a distribution if m(A) = m(B); P(T_1 > t) = e^{-m(t)} with failure rate r, sha256:ab27d84736959d91325dc48823d4e0df83bead12355c73830a28dc427de16aaf — https://www.randomservices.org/random/poisson/Nonhomogeneous.html"
    - "Huang, STAT 253/317 (U. Chicago, 2021) Lecture 11 slides, following Ross, Introduction to Probability Models ch.5, slide p.10 Definitions 5.4a-5.4b (intensity function, N(t+s) - N(s) ~ Poisson(m(t+s) - m(s))), sha256:a0e1f0472675b35264cff54d6a4223c90ad34df1381d76f2150b537b7b5b9e74 — https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture11.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain A tasks 1-2 PDF p.3; text references PDF p.6 (Daniel A1-5; Ross 5.2.1-5.2.4, 5.3, 5.4.1, 5.4.2), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Nonhomogeneous Poisson Process.md
---

![[Media/Figures/Nonhomogeneous_Poisson_Process.svg|340]]

A **Nonhomogeneous Poisson Process** is a [[Counting Process|counting process]] $\{N(t), t \ge 0\}$ whose events occur at a rate $\lambda(t)$ that changes with time. It has $N(0) = 0$, the numbers of events in non-overlapping intervals are independent, and the number of events in any interval has a [[Poisson Distribution|Poisson distribution]]. The rate $\lambda(t)$ is the [[Intensity Function|intensity function]], and the expected number of events by time $t$ is the mean value function

> $$m(t) = \int_0^t \lambda(u)\,du$$

The number of events in the interval $(a, b]$, $N(b) - N(a)$, is Poisson with mean

> $$m(b) - m(a) = \int_a^b \lambda(u)\,du$$

The variance of the number of events in $(a, b]$ is also $m(b) - m(a)$. When the rate is a constant $\lambda$, $m(t) = \lambda t$ and the process is an ordinary [[Poisson Process|Poisson process]].

> [!example]- What is the expected number of claims in the first four months, and what is the probability of no claims in the first month? {Example}
> Claims arrive as a nonhomogeneous Poisson process with rate $\lambda(t) = 3 + 2t$ per month, where $t$ is in months.
>
> > [!answer]-
> > - The expected number of claims in the first four months is $m(4) = \int_0^4 (3 + 2u)\,du = 12 + 16 = 28$.
> > - The number of claims in the first month is Poisson with mean $m(1) = 3 + 1 = 4$.
> > - The probability of no claims in the first month is $e^{-4} = 0.0183$.

> [!idea] The idea
> Two intervals of the same length have different expected numbers of events when the rate differs over them.

With $\lambda(t) = 3 + 2t$, the interval $(0, 2]$ has mean $\int_0^2 (3 + 2u)\,du = 10$, and the interval $(4, 6]$ has mean $\int_4^6 (3 + 2u)\,du = 26$.

## Time of the first event

The first event occurs after time $t$ exactly when no event occurs by time $t$, so the probability that the time of the first event, $T_1$, is greater than $t$ is

> $$P(T_1 > t) = e^{-m(t)}$$

The [[Hazard Rate|hazard rate]] of $T_1$ is therefore $\lambda(t)$. The interarrival times of a nonhomogeneous Poisson process are not exponential.

> [!example]- Claims arrive as a nonhomogeneous Poisson process with rate $\lambda(t) = 3 + 2t$ per month. What is the probability that the first claim arrives after half a month? {Example}
> - The expected number of claims in the first half month is $m(0.5) = 3(0.5) + (0.5)^2 = 1.75$.
> - The probability that the first claim arrives after half a month is $e^{-1.75} = 0.1738$.

## Thinning with a probability that changes over time

Suppose events occur as a Poisson process with constant rate $\lambda$, and an event at time $t$ is kept with probability $p(t)$, independently of all other events. By [[Poisson Thinning|thinning]], the kept events form a nonhomogeneous Poisson process with intensity function

> $$\lambda(t) = \lambda\, p(t)$$

> [!example]- What is the expected number of hail claims in the season, and what is the probability of no hail claims in the first month? {Example}
> Claims arrive at a rate of 12 per month during a 3-month season. A claim that arrives $t$ months into the season is a hail claim with probability $t/3$.
>
> > [!answer]-
> > - The hail claims form a nonhomogeneous Poisson process with intensity $\lambda(t) = 12 \times t/3 = 4t$.
> > - The expected number of hail claims in the season is $m(3) = \int_0^3 4u\,du = 18$.
> > - The expected number of hail claims in the first month is $m(1) = \int_0^1 4u\,du = 2$.
> > - The probability of no hail claims in the first month is $e^{-2} = 0.1353$.

> [!trap] Multiplying the rate by the length of the interval
> When the rate changes over time, the expected number of events is the integral of the rate, not the rate at one time multiplied by the length of the interval. With $\lambda(t) = 3 + 2t$, the expected number of claims in the first four months is $m(4) = 28$, not $\lambda(4) \times 4 = 44$.
