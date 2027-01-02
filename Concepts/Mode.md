---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:611eed4fb6a454392edb9e09243ecaa619b199c3234f0fa89f925f36d2777c5f
  sources:
    - "Siegrist (randomservices.org), 3.1 Discrete Distributions, an x that maximizes f is a mode, sha256:5e0c93156553d2ef42ae0822655df7b395f7b555f4e9940c2519be1ad294fc04 — https://www.randomservices.org/random/dist/Discrete.html"
    - "Siegrist (randomservices.org), 3.2 Continuous Distributions, an x that maximizes f is a mode, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.1 Measures of Location, mode of a sample is the most frequent value, sha256:a379d57df05f68449da82aa6115e08f349ba7ddfe1be3dcd3ea87f43471ad9a0 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm"
    - "Siegrist (randomservices.org), 14.4 The Poisson Distribution, single mode at floor(a) if a not an integer; modes a-1 and a if integer, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html"
    - "Siegrist (randomservices.org), 11.2 The Binomial Distribution, f(k) > f(k-1) iff k < (n+1)p; two modes when (n+1)p is an integer, sha256:223ab179871c6da69d1e68811192935c2f12d9762a62de02336f446dd47b10b9 — https://www.randomservices.org/random/bernoulli/Binomial.html"
    - "Siegrist (randomservices.org), 11.3 The Geometric Distribution, geometric PDFs decreasing, mode at the smallest value, sha256:505e140bf2af5fc070e9d1e4d1e7c49b9ff7b338d87a733deae797ae3ad82178 — https://www.randomservices.org/random/bernoulli/Geometric.html"
    - "Siegrist (randomservices.org), 5.1 Location-Scale Families, mode of X = a + bZ is a + b z, sha256:d9bc65924c926bd13e91d33c7f63a368fff73aa005bddc1aeb595de5d0fbc738 — https://www.randomservices.org/random/special/LocationScale.html"
    - "Siegrist (randomservices.org), 5.8 The Gamma Distribution, mode at k-1 for shape k>1, sha256:24d8bfbac0c1cdc05848961605509fb8cc7f4182127be1ff73bf9be78fedfeb6 — https://www.randomservices.org/random/special/Gamma.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), A.3.2.1 Gamma mode = θ(α-1), PDF p.9; A.3.3.1 Exponential mode = 0, PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.2 Continuous Distributions: an x that maximizes f is a mode, read 2027-01-02, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), The Triangle Distribution: density 2x/p on [0, p] and 2(1 − x)/(1 − p) on [p, 1]; mode at x = p; decreasing when p = 0, read 2027-01-02, sha256:288f3d00fd0b6ff1943e3cf388d3b073a11e6916fe6f2c70f7d4085bfa1fc645 — https://www.randomservices.org/random/special/Triangle.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mode.md
---

A **Mode** of a [[Random Variable|random variable]] $X$ is a value at which its probability function or [[Probability Density Function (PDF)|density]] $f(x)$ is largest:

> $$\text{mode} = \arg\max_x f(x)$$

- The maximum is taken over the support of $X$, where $f(x) > 0$.

For a [[Discrete Random Variable|discrete]] $X$, the mode is the most likely value. For a [[Continuous Random Variable|continuous]] $X$, it is the peak of the density. A distribution or data set with two equal peaks has two modes. No value of a data set occurs more often than its modes, so the frequency at a mode is the largest frequency in the data set.

> [!example]- A fleet's claim counts for twelve months were 1, 2, 3, 3, 3, 4, 4, 4, 5, 2, 6 and 0. What is the mode? {Example}
> - The mode of a data set is its most frequent value.
> - The counts 3 and 4 each occur three times, more than any other count.
> - The data set has two modes, 3 and 4.

## The mode of a discrete distribution

When the probabilities of a discrete distribution first rise and then fall, as the Poisson's and the binomial's do, they rise while the ratio of each probability to the one before it is above 1:

> $$\frac{f(k)}{f(k-1)} > 1$$

The mode is the last $k$ at which the ratio is at least 1. For a [[Poisson Distribution|Poisson]] with mean $\lambda$, the ratio is $\frac{\lambda}{k}$, and the mode is

> $$\lfloor \lambda \rfloor$$

- $\lfloor \lambda \rfloor$ is $\lambda$ rounded down.
- When $\lambda$ is a whole number, $\lambda - 1$ and $\lambda$ are both modes.

For a [[Binomial Distribution|binomial]] with $n$ trials and success probability $p$, the mode is

> $$\lfloor (n + 1)p \rfloor$$

- When $(n + 1)p$ is a whole number, $(n + 1)p - 1$ is a mode as well.

For a [[Geometric Distribution|geometric]] distribution, each probability is $1 - p$ times the one before it, so the probabilities only decrease. Its mode is the smallest value in its support, whatever $p$ is. The ratio rule needs probabilities that rise and then fall: for probabilities 0.4, 0.1, 0.2 and 0.3 on 0, 1, 2 and 3, the last ratio of at least 1 is at 3, but the mode is 0.

> [!example]- A fleet's monthly claim count $N$ is Poisson with mean 3.4. What is the most likely number of claims? {Example}
> Each probability is the one before it times $\frac{3.4}{k}$:
>
> | $k$ | $f(k)$ | $f(k)/f(k-1)$ |
> | --- | --- | --- |
> | 1 | 0.1135 | 3.40 |
> | 2 | 0.1929 | 1.70 |
> | 3 | 0.2186 | 1.13 |
> | 4 | 0.1858 | 0.85 |
>
> - The ratio drops below 1 between $k = 3$ and $k = 4$, so the probabilities rise up to 3 and fall after it.
> - The mode is 3, which agrees with $\lfloor 3.4 \rfloor = 3$.

## The mode of a continuous distribution

The mode of a continuous $X$ can be an endpoint of its support, such as 0 for an [[Exponential Distribution|exponential]], or a corner of the density, where two pieces meet. Any other mode is a point where the density stops rising, which solves

> $$f'(x) = 0 \quad \text{or an endpoint or corner}$$

Maximizing $\ln f(x)$ gives the same point, and is often easier. A constant in front of the density does not matter.

> [!example]- Claim sizes have density proportional to $x^2 e^{-x/500}$ for $x > 0$. What is the most likely claim size? {Example}
> - The constant doesn't matter, so maximize $\ln(x^2 e^{-x/500}) = 2\ln x - \frac{x}{500}$.
> - Its derivative is $\frac{2}{x} - \frac{1}{500}$, which is 0 at $x = 1{,}000$.
> - The second derivative, $-\frac{2}{x^2}$, is negative, so this point is a maximum.
> - The mode is 1,000. This is a [[Gamma|gamma]] density with $\alpha = 3$ and $\theta = 500$, whose mode is $(\alpha - 1)\theta$.

## The mode of a scaled variable

For a constant $c > 0$, the mode of $Y = cX$ is $c$ times the mode of $X$. The value $cx$ of $Y$ has the probability of the value $x$ of $X$, and a density only picks up the constant factor $\frac{1}{c}$, so the largest value moves from $x$ to $cx$.

## Mode, median and mean

The mode depends only on where the density is highest, so a long right tail pulls the [[Median|median]] and the [[Expected Value|mean]] above it. For a right-skewed distribution, mode < median < mean is typical.

The gamma claim size above has mode 1,000, median about 1,337 and mean 1,500. A [[Normal Distribution|normal]] distribution is symmetric about its mean $\mu$, so its mode, median and mean are all $\mu$.

> [!trap] A peak at an endpoint
> A density's largest value can sit at an end of its support, where $f'(x)$ is not 0. An [[Exponential Distribution|exponential]] density only falls, so its mode is 0. Compare the density at each critical point inside the support with its values at the endpoints.
