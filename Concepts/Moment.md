---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:8fab31409d578230d91b6246042db1608670dd6cf16508f731862f56455c93fe
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.1 Definitions and Basic Properties of expected value, Extensions: moment about a of order n; raw and central moments; second central moment is the variance, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "Siegrist (randomservices.org), 4.4 Skewness and Kurtosis, skw(X) = E[((X-mu)/sigma)^3] = (E(X^3) - 3 mu E(X^2) + 2 mu^3)/sigma^3; exponential skw = 2, E(X^n) = n!/r^n; symmetric is unskewed, sha256:45d1ae0c75cf3412cbf7e56ea88b6715cbd7520b581ff1e2808468f3d5b534c2 — https://www.randomservices.org/random/expect/Skew.html"
    - "Siegrist (randomservices.org), 4.6 Generating Functions, M^(n)(0) = E(X^n), sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), A.2.3.1 Pareto E[X^k] for -1<k<α PDF p.8; A.3.3.1 Exponential M(t) = (1-θt)^-1, E[X^k] = θ^k k! PDF p.11; A.5.1.1 Lognormal PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "Mack, Measuring the Variability of Chain Ladder Reserve Estimates (CAS Forum, Spring 1994), lognormal fit: sigma^2 = ln(1 + s.e.^2/R^2), mu = ln R - sigma^2/2, 90th percentile, PDF pp.18-19 (printed 118-119), sha256:f20a3d7ff26247fb26839073418b918b9823e6908829f9ae8f889f636e1a9da5 — https://www.casact.org/sites/default/files/2021-03/7_Mack_1994.pdf"
    - "CAS Exam 7 Content Outline, Fall 2026, Mack-Chain Ladder reading, task A.3.2 moments and percentiles of unpaid claim distributions, PDF pp.2,4, sha256:e95df415e1a47597af75da3b67ebac19b46b7d188c2dc9bfc7f8704b48118c21 — https://www.casact.org/sites/default/files/2026-03/Exam_7_CO_2026_Fall.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2027-01-02), Special Distributions > The Pareto Distribution, Moments: E(Z^n) = a/(a-n) for 0 < n < a, E(Z^n) = infinity for n >= a; details: the integral of a z^-(a+1-n) from 1 to infinity diverges if a+1-n <= 1 and is a/(a-n) if a+1-n > 1, sha256:2a199f9981591509d4e19a3350cf139c0dcfd448adbb65bcce0058b7c25a4d8b — https://www.randomservices.org/random/special/Pareto.html"
    - "Wikipedia, Lomax distribution (HTML fetched 2027-01-02), Non-central moments: E[X^nu] exists only if alpha > nu; Relation to the Pareto distribution: Lomax is Pareto Type I shifted to start at 0, sha256:b9307dc43943a264789ea7e284da986670bbd31ad4b6fa212442351815099310 — https://en.wikipedia.org/wiki/Lomax_distribution"
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 (moments; beta, exponential, gamma, normal and uniform named, lognormal not) p.3; readings exclude moment generating functions at Wackerly 3.9 and Leemis 3.4 and 6.3, pp.5-7, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "SOA Exam P sample questions, May 2026, full-text search: no moment generating function and no lognormal, sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf"
    - "Dawkins, Paul's Online Math Notes (Lamar University), Calculus II, Improper Integrals, fact box 'Convergence of the Integral of 1/x^p': for a > 0 the integral from a to infinity converges if p > 1 and diverges if p <= 1, HTML fetched 2027-01-02, sha256:da87e7dfd2b78c7a7bacbe549f69fff72e6f6cb7f1f48561cfc7b20b5c88300a — https://tutorial.math.lamar.edu/Classes/CalcII/ImproperIntegrals.aspx"
    - "Dawkins, Calculus II (tutorial.math.lamar.edu), Improper Integrals: ∫ₐ^∞ 1/x^p dx, a > 0, converges for p > 1 and diverges for p ≤ 1, read 2027-01-02, sha256:da87e7dfd2b78c7a7bacbe549f69fff72e6f6cb7f1f48561cfc7b20b5c88300a — https://tutorial.math.lamar.edu/Classes/CalcII/ImproperIntegrals.aspx"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Moment.md
---

A **Moment** of a [[Random Variable|random variable]] $X$ is the [[Expected Value|expected value]] of a power of $X$. The $n$th moment of $X$, also called the $n$th raw moment, is

> $$E[X^n] = \int_{-\infty}^{\infty} x^n f(x)\,dx$$

- $f(x)$ is the [[Probability Density Function (PDF)|density]] of $X$.
- For a discrete $X$, the integral is the sum $\sum_x x^n f(x)$.

The first moment is the mean $\mu$. "The second moment" said without qualification is $E[X^2]$, taken about 0, not the variance.

> [!example]- Claim sizes $X$ are exponential with mean $\theta = 1{,}000$. What is $E[X^2]$? {Example}
> - The density is $f(x) = \frac{1}{\theta}e^{-x/\theta}$ for $x > 0$.
> - Integrating by parts twice gives $E[X^2] = 2\theta^2$.
> - $E[X^2] = 2(1{,}000)^2 = 2{,}000{,}000$.
> - In general, an [[Exponential Distribution|exponential]] has $E[X^n] = n!\,\theta^n$.

## Central moments

The $n$th central moment is the same expected value taken about the mean $\mu$:

> $$E\big[(X - \mu)^n\big]$$

The second central moment is the [[Variance|variance]]. It is found from the first two raw moments:

> $$\text{Var}(X) = E[X^2] - \mu^2$$

So the second moment is $E[X^2] = \text{Var}(X) + \mu^2$.

> [!example]- A claim count $N$ has mean 2 and variance 3. What is $E[N^2]$? {Example}
> - The second moment is the variance plus the square of the mean.
> - $E[N^2] = 3 + 2^2 = 7$.

## Skewness

The skewness measures a distribution's asymmetry. It is the third central moment divided by the cube of the [[Standard Deviation|standard deviation]] $\sigma$:

> $$\gamma_1 = \frac{E\big[(X - \mu)^3\big]}{\sigma^3}$$

A positive skewness means a long right tail. Every odd central moment of a symmetric distribution is 0, so its skewness is 0.

> [!example]- Claim sizes $X$ are exponential with mean 1,000, so $E[X^2] = 2 \times 10^6$ and $E[X^3] = 6 \times 10^9$. What is the skewness? {Example}
> - The third central moment expands into raw moments:
>
> $$
> \begin{aligned}
> & E\big[(X - \mu)^3\big] \\
> &= E[X^3] - 3\mu E[X^2] + 2\mu^3 \\
> &= 6 \times 10^9 - 6 \times 10^9 + 2 \times 10^9 \\
> &= 2 \times 10^9
> \end{aligned}
> $$
>
> - The variance is $2 \times 10^6 - 10^6 = 10^6$, so $\sigma = 1{,}000$.
> - The skewness is $\frac{2 \times 10^9}{10^9} = 2$.

## Moments that do not exist

A moment exists only when its sum or integral converges. The integral of $x^{-k}$ from 1 to $\infty$ converges only when $k > 1$, and its value is

> $$\int_1^{\infty} x^{-k}\,dx = \begin{cases} \frac{1}{k - 1} & k > 1 \\ \infty & k \le 1 \end{cases}$$

A heavy-tailed [[Pareto Distribution|Pareto]] with shape $\alpha$ has $E[X^n]$ finite only for $n < \alpha$.

> [!example]- A loss $X$ has density $f(x) = 2x^{-3}$ for $x > 1$. Do $E[X]$ and $E[X^2]$ exist? {Example}
> - $E[X] = \int_1^{\infty} 2x^{-2}\,dx$. The power is $k = 2 > 1$, so it converges, to 2.
> - $E[X^2] = \int_1^{\infty} 2x^{-1}\,dx$. The power is $k = 1$, so it diverges.
> - The mean is 2, and the second moment does not exist.

> [!trap] A formula for a moment that does not exist
> The Pareto formula for $E[X^2]$ divides by zero at $\alpha = 1$ and $\alpha = 2$, and returns a number for other $\alpha < 2$, but $E[X^2]$ is infinite for every $\alpha \leq 2$. Check $n < \alpha$ before using it.

## On other exams

### Moments from the moment generating function

The moment generating function of $X$ is $M_X(t) = E[e^{tX}]$. Its $n$th derivative at 0 is the $n$th moment:

> $$E[X^n] = M_X^{(n)}(0)$$

The function itself gives other expected values, such as $E[e^{X}] = M_X(1)$.

> [!example]- An exponential $X$ with mean $\theta$ has $M_X(t) = (1 - \theta t)^{-1}$. What are $E[X]$ and $E[X^2]$? {Example}
> - The first derivative is $M_X'(t) = \theta(1 - \theta t)^{-2}$, so $E[X] = M_X'(0) = \theta$.
> - The second derivative is $M_X''(t) = 2\theta^2(1 - \theta t)^{-3}$.
> - So $E[X^2] = M_X''(0) = 2\theta^2$.

### Matching a lognormal to two moments

A [[Lognormal Distribution|lognormal]] is a random variable whose logarithm is normal with mean $\mu$ and variance $\sigma^2$. The lognormal with a given mean $m$ and standard deviation $s$ has

> $$\sigma^2 = \ln\!\left(1 + \frac{s^2}{m^2}\right)$$

> $$\mu = \ln m - \frac{\sigma^2}{2}$$

Mack (1994) uses this to fit a lognormal to a chain-ladder reserve and its standard error, and reads [[Percentile|percentiles]] off it.

> [!example]- A reserve has mean 100 and standard error 50. Which lognormal has the same mean and standard deviation? {Example}
> - $\sigma^2 = \ln(1 + 0.25) = 0.2231$.
> - $\mu = \ln 100 - 0.1116 = 4.4936$.
