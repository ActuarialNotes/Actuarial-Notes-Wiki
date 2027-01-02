---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:47625a765ad9add7074dddc97fa6790f875a3901b7e7a42152274106c28282a7
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Def. 2.2 F(x) = P(X <= x), Thm 2.1, PDF p.69 (printed 61), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, F increasing, limits 0 and 1, right-tail function 1 - F, F(x^-) = P(X<x), jump = P(X=x), P(a<X<=b)=F(b)-F(a), sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "Siegrist (randomservices.org), 6.6 Order Statistics, extreme order statistics: F_n(x) = F(x)^n for the maximum, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Siegrist (randomservices.org), 3.7 Transformations of Random Variables, Minimum and Maximum: H(x) = F_1(x)...F_n(x), sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), A.3.3.1 Exponential F(x) = 1 - e^{-x/θ}, PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 6.6 Order Statistics: F_n(x) = [F(x)]^n for the maximum of a random sample, read 2027-01-02, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.7 Transformations, Minimum and Maximum: H(x) = F_1(x)⋯F_n(x) for independent variables, read 2027-01-02, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cumulative Distribution Function (CDF).md
---

![[Media/Figures/Cumulative_Distribution_Function_CDF.svg|340]]

A **Cumulative Distribution Function (CDF)** is the function that gives, for each $x$, the [[Probability|probability]] that a [[Random Variable|random variable]] $X$ takes a value at most $x$. The CDF of $X$ is

> $$F(x) = P(X \leq x)$$

Every CDF rises from 0 to 1 and never decreases. The probability that $X$ exceeds $x$ is $1 - F(x)$, called the survival function $S(x)$.

> [!example]- A loss $X$ has CDF $F(x) = 1 - e^{-x/1000}$ for $x \geq 0$. What is the probability that a loss exceeds 1,000? {Example}
> - $F(1000) = 1 - e^{-1} = 0.6321$ is the probability of a loss of at most 1,000.
> - The probability of a loss above 1,000 is $1 - 0.6321 = 0.3679$.

## The CDF of a continuous random variable

For a [[Continuous Random Variable|continuous random variable]] with [[Probability Density Function (PDF)|density]] $f$, the CDF is the area under $f$ up to $x$:

> $$F(x) = \int_{-\infty}^{x} f(t)\,dt$$

- $t$ is the variable of integration.

The integral starts at the lower end of the support, below which $f$ is 0. Below the support $F(x) = 0$, and from the upper end of the support on $F(x) = 1$.

> [!example]- A loss $X$ is uniform on $[0, 5]$, so its density is $\frac{1}{5}$ there. What is its CDF? {Example}
> - For $x < 0$ there is no area yet, so $F(x) = 0$.
> - For $0 \leq x \leq 5$, $F(x) = \int_0^x \frac{1}{5}\,dt = \frac{x}{5}$.
> - For $x > 5$, all the area is counted, so $F(x) = 1$.

## Probabilities of intervals

The probability that $X$ falls in an interval is how much the CDF grows across it:

> $$P(a < X \leq b) = F(b) - F(a)$$

For a continuous $X$, single values have probability 0, so it doesn't matter whether either endpoint is included.

> [!example]- A loss $X$ is uniform on $[0, 5]$, with $F(x) = \frac{x}{5}$. What are $P(2 \leq X \leq 4)$ and $P(X \geq 2 \mid X \leq 4)$? {Example}
> - The first is the growth of the CDF from 2 to 4, $F(4) - F(2) = 0.8 - 0.4$, so $P(2 \leq X \leq 4) = 0.4$.
> - Given $X \leq 4$, the event $X \geq 2$ is the interval $[2, 4]$, so the [[Conditional Probability|conditional probability]] divides by $F(4) = 0.8$.
> - The second is $\frac{0.4}{0.8} = 0.5$.

## The CDF of a discrete random variable

The CDF of a [[Discrete Random Variable|discrete random variable]] is a step function. It jumps at each value $x$ by the probability of that value:

> $$P(X = x) = F(x) - F(x^-)$$

- $F(x^-)$ is the limit of $F$ from the left at $x$.

At a jump, $F(x)$ already includes the probability at $x$. For a count on $0, 1, 2, \ldots$, $P(X = k) = F(k) - F(k - 1)$, and "at most $k$" is $F(k)$, the sum of the probabilities of $0$ through $k$.

> [!example]- A payment $Y$ has CDF $F(y) = 0$ for $y < 0$, $F(y) = 0.25 + 0.5y$ for $0 \leq y < 1$ and $F(y) = 1$ for $y \geq 1$. What are $P(Y = 0)$, $P(Y = 1)$ and $P(0.5 < Y < 1)$? {Example}
> - At 0, $F$ jumps from 0 to 0.25, so $P(Y = 0) = 0.25$.
> - Just below 1, $F$ approaches 0.75, and at 1 it is 1, so $P(Y = 1) = 0.25$.
> - The event $0.5 < Y < 1$ excludes 1, so it uses the left limit $F(1^-)$:
>
> $$
> \begin{aligned}
> P(0.5 < Y < 1) &= F(1^-) - F(0.5) \\
> &= 0.75 - 0.5 \\
> &= 0.25
> \end{aligned}
> $$

## The CDF of the largest of several values

If $X_1, \ldots, X_n$ are independent with common CDF $F$ ([[Independent and Identically Distributed|i.i.d.]]), their largest value is at most $x$ only when every one of them is. So the CDF of the largest value is

> $$
> \begin{aligned}
> & P(\max(X_1, \ldots, X_n) \leq x) = F(x)^n \\
> & \text{for i.i.d. } X_i
> \end{aligned}
> $$

> [!example]- Three independent losses are each uniform on $[0, 1]$. What is the probability that the largest is at most 0.5? {Example}
> - Each loss has $F(0.5) = 0.5$.
> - All three must be at most 0.5, so the probability is $0.5^3 = 0.125$.

> [!trap] $\leq$ or $<$ at a jump
> At a jump the two differ by the jump. With the payment above, $P(Y \leq 0) = F(0) = 0.25$ but $P(Y < 0) = 0$. Use $F(x)$ for an event that includes $x$, and the left limit $F(x^-)$ for one that excludes it.
