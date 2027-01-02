---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:8bc49cd5d40574050307ebd6ad5cf17b69905ea1f19ae1658e5b3828b0bd711f
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), §2.2 Def. 2.2 and Thm 2.1 F(x) = integral of f, F' = f; density value not a probability (f(3/4)=3/2), PDF pp.68-69 (printed 60-61), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist (randomservices.org), 3.2 Continuous Distributions, PDF: f >= 0, integrates to 1, P(A) = integral over A; countable sets have probability 0, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.1 Definitions and Basic Properties of expected value, continuous expected value and change of variables, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "Siegrist (randomservices.org), 4.9 Expected Value as an Integral, E(X) = integral_0^inf P(X > x) dx for X >= 0, sha256:13db7b0f6f791843abcef65cf16e1214b8e745e3f9eeac74e01cc96fa3a032bc — https://www.randomservices.org/random/expect/Integral.html"
    - "Pishro-Nik, Introduction to Probability (probabilitycourse.com), 4.3.1 Mixed Random Variables, mixed random variable from a continuous one, point mass as jump, sha256:fde8acad09aa842a59a0f86b6677eb145d1a1053d489f66fe70efc3b5d706900 — https://www.probabilitycourse.com/chapter4/4_3_1_mixed.php"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.9 Expected Value as an Integral: X nonnegative ⇒ E(X) = ∫₀^∞ P(X > x) dx, read 2027-01-02, sha256:13db7b0f6f791843abcef65cf16e1214b8e745e3f9eeac74e01cc96fa3a032bc — https://www.randomservices.org/random/expect/Integral.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Continuous Random Variable.md
---

A **Continuous Random Variable** is a [[Random Variable|random variable]] whose probabilities are areas under a density function. The probability that a continuous random variable $X$ lies between $a$ and $b$ is

> $$P(a \le X \le b) = \int_a^b f(x)\,dx$$

- $f(x)$ is the [[Probability Density Function (PDF)|probability density function]] of $X$, with $f(x) \ge 0$ and $\int_{-\infty}^{\infty} f(x)\,dx = 1$.

A single value has probability 0, so $P(a < X < b) = P(a \le X \le b)$.

> [!example]- A claim size $X$, in thousands, has density $f(x) = c(10 - x)$ for $0 < x < 10$. What are $c$ and $P(X > 4)$? {Example}
> - The density must integrate to 1: $\int_0^{10} c(10 - x)\,dx = 50c = 1$, so $c = 0.02$.
> - The probability that the claim exceeds 4 is
>
> $$
> \begin{aligned}
> P(X > 4) &= \int_4^{10} 0.02(10 - x)\,dx \\
> &= 0.02(50 - 32) \\
> &= 0.36
> \end{aligned}
> $$

## The cumulative distribution function

The [[Cumulative Distribution Function (CDF)|cumulative distribution function]] of $X$ is the area to the left of $x$:

> $$F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt$$

The density is the derivative of the CDF:

> $$f(x) = F'(x)$$

The probability of an interval is then a difference, $P(a < X \le b) = F(b) - F(a)$.

> [!example]- $X$ has CDF $F(x) = \frac{x^2}{16}$ for $0 \le x \le 4$. What are its density and $P(1 < X < 3)$? {Example}
> - The density is $f(x) = F'(x) = \frac{x}{8}$ for $0 < x < 4$.
> - $P(1 < X < 3) = F(3) - F(1)$, which is $\frac{9}{16} - \frac{1}{16} = 0.5$.

## Expected value of a function

The [[Expected Value|expected value]] of a function $g(X)$ weights $g(x)$ by the density:

> $$E[g(X)] = \int_{-\infty}^{\infty} g(x)\,f(x)\,dx$$

For $X \ge 0$, the mean is also the integral of the survival function:

> $$E[X] = \int_0^{\infty} \big(1 - F(x)\big)\,dx \quad \text{for } X \ge 0$$

> [!example]- For the claim size $X$ with density $0.02(10 - x)$ on $(0, 10)$, what is $E[X]$? {Example}
> - Integrating $x$ against the density gives the mean:
>
> $$
> \begin{aligned}
> E[X] &= \int_0^{10} 0.02\,x(10 - x)\,dx \\
> &= 0.02\left(500 - \tfrac{1000}{3}\right) \\
> &= 3.333
> \end{aligned}
> $$
>
> - The CDF is $F(x) = 0.2x - 0.01x^2$, so the survival integral gives the same mean:
>
> $$
> \begin{aligned}
> E[X] &= \int_0^{10} \big(1 - F(x)\big)\,dx \\
> &= 10 - 10 + 3.333 \\
> &= 3.333
> \end{aligned}
> $$

## Payments under a deductible

A payment on a continuous loss need not be continuous. Under a [[Deductible|deductible]] $d$, the payment $Y = \max(X - d, 0)$ is 0 whenever $X \le d$. That point mass, $P(X \le d)$, makes $Y$ a [[Random Variable#Mixed random variables|mixed]] random variable. Its mean integrates only over losses above $d$:

> $$E[Y] = \int_d^{\infty} (x - d)\,f(x)\,dx$$

> [!example]- A loss $X$ is uniform on $(0, 1{,}000)$ and the policy pays $Y = \max(X - 200, 0)$. What are $P(Y = 0)$ and $E[Y]$? {Example}
> - $P(Y = 0) = P(X \le 200) = 0.2$.
> - Only losses above 200 pay:
>
> $$
> \begin{aligned}
> E[Y] &= \int_{200}^{1000} \frac{x - 200}{1{,}000}\,dx \\
> &= \frac{800^2 / 2}{1{,}000} \\
> &= 320
> \end{aligned}
> $$

> [!trap] Reading a density as a probability
> A density is a rate, not a probability, and it can exceed 1. The uniform density on $(0, 0.5)$ is 2. Only an area under the density is a probability.
