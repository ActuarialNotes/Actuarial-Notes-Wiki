---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0cff9810efc1f514bd0e4db20b7ed22fa4065c7136e2e77fcf7f1c295f9ff96e
  sources:
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 4, Definitions 4.17 and 4.18, Propositions 4.12, 4.20 and 4.21, sha256:450f58a061c576493c1908c80487c92e198583cb464c01b4fd83a0d06fb791b4 — https://personal.ntu.edu.sg/nprivault/MA5182/brownian-motion-stochastic-calculus.pdf"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Itō Integral.md"
---

An **Itō Integral** is the integral of a process with respect to Brownian motion. In pricing it is the gain from holding a changing number of units $u_t$ of an asset whose price moves with the Brownian motion $W_t$. It is the limit of sums that use the integrand's value at the start of each interval:

> $$\int_0^T u_t\,dW_t = \lim_{n \to \infty} \sum_{i=1}^{n} u_{t_{i-1}}\left(W_{t_i} - W_{t_{i-1}}\right)$$

- $u_t$ is adapted, which means that it depends only on information available at time $t$.
- $0 = t_0 < t_1 < \dots < t_n = T$ is a partition of $[0, T]$ whose largest step goes to zero.

The sum is exact for a position that changes only on the dates of the partition. Other integrands are approximated by such positions, and the limit is taken in mean square. The integral is defined for every adapted $u_t$ with

> $$E\left[\int_0^T u_t^2\,dt\right] < \infty$$

> [!idea] The idea
> The position is chosen before each price move, so on average it gains nothing from a process with no drift.

## Properties

When the condition above holds, the integral has a mean of zero:

> $$E\left[\int_0^T u_t\,dW_t\right] = 0$$

Seen as a process in its upper limit, it is a [[Martingale|martingale]]. Its variance comes from the [[Itō Isometry|Itō isometry]].

If $u_t$ is a non-random function $f(t)$, the integral is also [[Normal Distribution|normal]]:

> $$\int_0^T f(t)\,dW_t \sim N\left(0, \int_0^T f(t)^2\,dt\right)$$

If $u_t$ is random, the integral is generally not normal.

> [!example]- What is the probability that $\int_0^3 t\,dW_t$ exceeds 4? {Example}
> - The integrand $t$ is not random, so the integral is normal with a mean of zero.
> - Its variance is $\int_0^3 t^2\,dt = 9$, so its standard deviation is $3$.
> - The probability is $1 - N(4/3) = 0.0912$.

## The start of each interval

The choice of point matters because Brownian motion is so rough. For $\int_0^T W_t\,dW_t$, using the end of each interval in place of the start adds the sum of the squared increments, which tends to $T$ and not to zero.

> [!example]- What do the two sums give on this path? {Example}
> A Brownian path is observed at $t = 0$, $0.25$, $0.5$, $0.75$ and $1$, with values $0$, $0.6$, $0.2$, $0.9$ and $0.5$. Approximate $\int_0^1 W_t\,dW_t$.
>
> > [!answer]-
> > - The increments are $0.6$, $-0.4$, $0.7$ and $-0.4$.
> > - Values at the start of each interval give $0(0.6) + 0.6(-0.4) + 0.2(0.7) + 0.9(-0.4) = -0.46$.
> > - Values at the end give $0.6(0.6) + 0.2(-0.4) + 0.9(0.7) + 0.5(-0.4) = 0.71$.
> > - The difference is $1.17$, the sum of the squared increments, whose expected value is $1$.
> > - The Itō integral uses the start. [[Itō's Lemma|Itō's lemma]] gives its exact value as $\tfrac12(W_1^2 - 1) = -0.375$, which the first sum approaches as the grid gets finer.

An investor who used the end of each interval would be choosing the position after seeing the price move.

[[Itō Calculus]] sets out the rules for working with these integrals, and a [[Stochastic Differential Equation|stochastic differential equation]] is shorthand for an equation that contains one.

> [!trap] Integrating as in ordinary calculus
> $\int_0^T W_t\,dW_t$ is not $\tfrac12 W_T^2$. That has a mean of $\tfrac12 T$, and an Itō integral must have a mean of zero.
