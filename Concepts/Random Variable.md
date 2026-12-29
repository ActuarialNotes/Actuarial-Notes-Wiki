---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:fe089b17946e4de2072a6053df02b67007766010b55a5a31c3672674b1d1f902
  sources:
    - "Pishro-Nik, Introduction to Probability (probabilitycourse.com), 3.1.1 Random Variables, X: S -> R, a real-valued function assigning a number to each outcome, sha256:ca3736f28f35830a20c0db676f5abd3d68f310b0197a3f22665c800339a9d935 — https://www.probabilitycourse.com/chapter3/3_1_1_random_variables.php"
    - "Siegrist (randomservices.org), 3.1 Discrete Distributions, countable set of values, mode definition, sha256:5e0c93156553d2ef42ae0822655df7b395f7b555f4e9940c2519be1ad294fc04 — https://www.randomservices.org/random/dist/Discrete.html"
    - "Siegrist (randomservices.org), 3.2 Continuous Distributions, single points have probability 0; PDF definition, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
    - "Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, P(X=x) = F(x) - F(x^-), size of the jump; F(x^-) = P(X<x), sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "Pishro-Nik, Introduction to Probability (probabilitycourse.com), 4.3.1 Mixed Random Variables, CDF = continuous part + staircase; c(y) does not integrate to one; EY = integral y c(y) dy + sum y_k P(Y=y_k), sha256:fde8acad09aa842a59a0f86b6677eb145d1a1053d489f66fe70efc3b5d706900 — https://www.probabilitycourse.com/chapter4/4_3_1_mixed.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.1 Definitions and Basic Properties of expected value, expected value of a mixed distribution; change of variables theorem, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), A.3.3.1 Exponential E[X ∧ x] = θ(1 - e^{-x/θ}), PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Random Variable.md
---

![[Media/Figures/Random_Variable.svg|340]]

> [!why] What a random variable is for
> A random variable is for turning results into numbers, so that the results can be added up and averaged. A house burns down this year or it doesn't, and neither of those is a number. Give a house 1 if it burns down and 0 if it doesn't. The total over 1,000 houses is then the number that burned down.

A **Random Variable** is a function that assigns a real number to each outcome in a [[Sample Space|sample space]]. A random variable $X$ on the sample space $S$ is written

> $$X : S \to \mathbb{R}$$

- $\mathbb{R}$ is the set of real numbers.

> [!example]- Two fair coins are flipped and $X$ is the number of heads. What values can $X$ take, and with what probabilities? {Example}
> - The sample space is $S = \{TT, TH, HT, HH\}$, and each outcome has probability $\frac{1}{4}$.
> - $X(TT) = 0$, $X(TH) = X(HT) = 1$ and $X(HH) = 2$.
> - Two outcomes give the value 1, so $P(X = 0) = \frac{1}{4}$, $P(X = 1) = \frac{1}{2}$ and $P(X = 2) = \frac{1}{4}$.

## Types of random variables

- A **[[Discrete Random Variable|discrete random variable]]** takes a finite or countably infinite set of values, each with its own probability, like a number of claims.
- A **[[Continuous Random Variable|continuous random variable]]** has a density, so every single value has probability 0, like the size of a loss.
- A **mixed random variable** has a continuous part and at least one single value with positive probability, like a payment under a [[Deductible|deductible]] or a [[Benefit Limit|limit]].

## Mixed random variables

A single value $x$ with positive probability is a **point mass**. It shows as a jump in the [[Cumulative Distribution Function (CDF)|CDF]] $F(x) = P(X \le x)$, and its probability is the size of the jump:

> $$P(X = x) = F(x) - F(x^-)$$

- $F(x^-) = P(X < x)$ is the limit of $F$ from the left at $x$.

> [!example]- A payment $Y$ has CDF $F(y) = 0$ for $y < 0$, $F(y) = 0.4 + 0.001y$ for $0 \le y < 400$, and $F(y) = 1$ for $y \ge 400$. What are its point masses? {Example}
> - At 0, $F$ jumps from 0 to 0.4, so $P(Y = 0) = 0.4$.
> - Just below 400, $F$ reaches $0.4 + 0.001(400) = 0.8$, and at 400 it is 1, so $P(Y = 400) = 0.2$.
> - Between the jumps $F$ rises at the rate $0.001$, which is the density of the continuous part.

## Expected value of a mixed random variable

The [[Expected Value|expected value]] of a function $g$ of a mixed random variable $X$ adds the point masses to the integral over the continuous part:

> $$E[g(X)] = \sum_i g(x_i)\,P(X = x_i) + \int g(x)\,f(x)\,dx$$

- $x_i$ are the point masses.
- $f(x)$ is the density of the continuous part. It integrates to $1 - \sum_i P(X = x_i)$, not to 1.

> [!example]- A loss $X$ is exponential with mean 1,000, and the policy pays $Y = \min(X, 1{,}500)$. What is the expected payment? {Example}
> - Every loss above 1,500 pays exactly 1,500, so $Y$ has a point mass at 1,500.
> - Its probability is $P(X > 1{,}500)$, which is $e^{-1.5} = 0.2231$.
> - Below 1,500, $Y$ follows the density of $X$, $f(x) = \frac{e^{-x/1000}}{1000}$.
> - The expected payment adds the point mass to the integral:
>
> $$
> \begin{aligned}
> E[Y] &= \int_0^{1500} x\,f(x)\,dx \\
> &\quad + 1{,}500\,e^{-1.5} \\
> &= 1{,}000\left(1 - e^{-1.5}\right) \\
> &= 776.87
> \end{aligned}
> $$

> [!trap] Calling a payment continuous
> A payment $Y = \max(X - 200, 0)$ on a continuous loss takes every value from 0 up, yet $P(Y = 0) = P(X \le 200) > 0$. It is mixed. Integrating only the density misses the point mass, so check the CDF for jumps first.
