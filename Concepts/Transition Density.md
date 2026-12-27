---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:875002504e55d35669c496e15c4129d06b975a41813b5aece08c1a63a7172b71
  sources:
    - "SOA Research Institute, Calibrating Interest Rate Models (2023), sections 2 to 3.1, pp.11-14 and 20-21, sha256:a8f07c9529d77c6eaf08a4e1e38ed7ccf528f53f153f1b5e2cfbf3882d606dde — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/interest-rate-model-calibration-study.pdf"
    - "Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 17, equations (17.1)-(17.3), pp.610-611, sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf"
    - "SOA, INV 201 July 2026 solutions, Question 4(b), p.16, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Transition Density.md
---

The **Transition Density** of a process is the probability density of its value at a later time, given its value now. For a process $X_t$ with no memory beyond its current value, it is the function $p$ in

> $$P\left[X_{t+s} \in A \mid X_t = x\right] = \int_A p(y \mid x, s)\,dy$$

- $x$ is the value now and $y$ a possible value after a time $s$.
- $A$ is any set of values.

When the density is known, it gives probabilities, expected values and exact simulated values at $t + s$ with no steps in between.

## The Vasicek model

Suppose a rate follows $dr_t = a(b - r_t)\,dt + \sigma\,dW_t$. Its transition density is [[Normal Distribution|normal]], with mean and variance

> $$m(s) = b + (r_t - b)e^{-as}$$

> $$v(s) = \frac{\sigma^2}{2a}\left(1 - e^{-2as}\right)$$

- $a$ is the speed of mean reversion, $b$ the long-run mean and $\sigma$ the volatility.

As $s$ grows, the density settles to a normal with mean $b$ and variance $\sigma^2/(2a)$, whatever the starting rate.

> [!example]- What is the probability that this rate is negative after one year and after five? {Example}
> A short rate is Vasicek with $a = 0.25$, $b = 4\%$ and $\sigma = 1.5\%$. It is now $1\%$.
>
> > [!answer]-
> > - After one year the mean is $0.04 - 0.03e^{-0.25} = 1.664\%$.
> > - The variance is $0.000225(1 - e^{-0.5})/0.5$, so the standard deviation is $1.331\%$.
> > - The probability is $N(-1.664/1.331) = N(-1.250) = 10.6\%$.
> > - After five years the mean is $3.141\%$ and the standard deviation is $2.032\%$.
> > - The probability is $N(-1.545) = 6.1\%$. The rate has had time to move back toward $4\%$.

## Other common models

| Model | Transition density of the later value |
| --- | --- |
| Geometric Brownian motion | Lognormal |
| Vasicek | Normal |
| Cox-Ingersoll-Ross | A scaled noncentral chi-square |

Many other models have no density in closed form. [[Euler-Maruyama Discretization#Transition density methods|Transition density methods]] and time-stepping schemes are the two ways to simulate, and the density is the exact one.

## Compared with an Euler step

An Euler step replaces the true density with a normal whose mean and variance come from the drift and volatility at the start.

> [!example]- How far off is one Euler step of a year? {Example}
> Take the rate above and one step of $s = 1$.
>
> - The Euler mean is $0.01 + 0.25(0.04 - 0.01) = 1.75\%$ and the standard deviation is $1.5\%$.
> - The Euler probability of a negative rate is $N(-1.75/1.5) = 12.2\%$, against the exact $10.6\%$.
> - With small steps the two are close, and the Euler scheme works for models with no known density.

## Fitting a model

A transition density gives the exact likelihood of a series of observations. If a process is observed at equal intervals $\delta$, the likelihood is

> $$L = \prod_{i=1}^{n} p\left(x_i \mid x_{i-1}, \delta\right)$$

- $x_0, x_1, \dots, x_n$ are the observed values.

[[Maximum Likelihood Estimation|Maximum likelihood]] picks the parameters that make $L$ largest. For the Cox-Ingersoll-Ross model this uses the noncentral chi-square density. An ordinary regression of the rate changes would be inappropriate there, because their variance depends on the level of the rate.

> [!trap] Using $\sigma^2s$ for the variance of a mean-reverting rate
> Mean reversion pulls the rate back, so its variance grows more slowly than $\sigma^2s$. In the example the five-year standard deviation is $2.03\%$, and $1.5\%\sqrt5$ would give $3.35\%$.
