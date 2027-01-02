---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0ea19e6ca5b7f9b7e45bce21f706a3dca40a856265d9df814068f88e9bb77dbe
  sources:
    - "Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7b: Covariance and Correlation, covariance computed as a double sum p(x_i,y_j) x_i y_j and as a double integral of xy f(x,y), p.2, sha256:71f8a7b5f3b2233de2e8722ec1372f5704195efc2a6fb72c50c8ef505f92c4dc — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-b.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Basic Properties of Expected Value, change of variables for E[r(X,Y)]; additive property E(X+Y) = E(X) + E(Y) with no independence; independent X, Y: E(XY) = E(X)E(Y), HTML fetched 2026-12-19, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Independence, functions of independent variables are independent, HTML fetched 2026-12-19, sha256:5f47788c1c3a1a7a6b7b916b9d339bb59184c723dc6d2ccd05fd1a11639054c9 — https://www.randomservices.org/random/prob/Independence.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Covariance and Correlation, cov(X,Y) = E(XY) - E(X)E(Y), HTML fetched 2026-12-19, sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.1: X and Y independent ⇒ E[u(X)v(Y)] = E[u(X)]E[v(Y)], read 2027-01-02, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Moments for Joint Distributions.md
---

![[Media/Figures/Moments_for_Joint_Distributions.svg|340]]

**Moments for Joint Distributions** are the expected values of functions of two or more [[Random Variable|random variables]], calculated from their [[Joint Probability Function|joint probability function]]. For discrete random variables $X$ and $Y$ with joint probability function $p(x, y)$, the expected value of a function $g(X, Y)$ is

> $$E[g(X, Y)] = \sum_x \sum_y g(x, y)\,p(x, y)$$

- The sum runs over every pair $(x, y)$ with $p(x, y) > 0$.

> [!example]- A policyholder's numbers of auto claims $X$ and home claims $Y$ in a year have the joint probabilities below. What is $E[XY]$? {Example}
> | $X$ \ $Y$ | 0 | 1 | 2 |
> | --- | --- | --- | --- |
> | 0 | 0.36 | 0.18 | 0.06 |
> | 1 | 0.10 | 0.20 | 0.10 |
>
> - The product $xy$ is 0 in every cell with $x = 0$ or $y = 0$, so only the cells $(1, 1)$ and $(1, 2)$ contribute.
> - $E[XY]$ is $0.20 + 2(0.10) = 0.40$.

## Continuous random variables

For continuous random variables with joint density $f(x, y)$, the sum becomes a double integral over the region where $f(x, y) > 0$:

> $$E[g(X, Y)] = \iint g(x, y)\,f(x, y)\,dx\,dy$$

> [!example]- The times $X$ and $Y$ of a policy's first and second claims, in years, have joint density $f(x, y) = 2$ on $0 < x < y < 1$. What is $E[XY]$? {Example}
> - For each $y$, the region runs from $x = 0$ to $x = y$, so those are the inner limits.
> - Integrating $x$ first, then $y$:
>
> > $$
> > \begin{aligned}
> > E[XY] &= \int_0^1 \int_0^y 2xy\,dx\,dy \\
> > &= \int_0^1 y^3\,dy \\
> > &= \frac{1}{4}
> > \end{aligned}
> > $$

## Expected value of a sum

The expected value of a sum of random variables is

> $$E[X + Y] = E[X] + E[Y]$$

This holds whether or not $X$ and $Y$ are independent.

> [!example]- For the auto and home claims in the table above, what is the expected total number of claims? {Example}
> - The row totals 0.60 and 0.40 give $E[X] = 0.40$.
> - The column totals 0.46, 0.38 and 0.16 give $E[Y]$ as $0.38 + 2(0.16) = 0.70$.
> - $E[X + Y]$ is $0.40 + 0.70 = 1.1$, even though the two counts are dependent.

## Expected value of a product

For [[Independent Random Variables|independent random variables]] $X$ and $Y$, the expected value of a product of a function of each is

> $$
> \begin{aligned}
> & E[g(X)\,h(Y)] = E[g(X)]\,E[h(Y)] \\
> & \text{for independent } X \text{ and } Y
> \end{aligned}
> $$

Without independence, $E[XY]$ must be calculated from the joint distribution. Its excess over $E[X]\,E[Y]$ is the [[Covariance|covariance]].

> [!example]- Independent random variables have $E[X] = 2$, $E[X^2] = 5$, $E[Y] = 3$ and $E[Y^2] = 10$. What is $\text{Var}(XY)$? {Example}
> - By independence, $E[XY] = (2)(3) = 6$.
> - Taking $g(x) = x^2$ and $h(y) = y^2$, $E[X^2 Y^2] = (5)(10) = 50$.
> - $\text{Var}(XY) = 50 - 6^2 = 14$.

> [!trap] Taking the function of the means
> Only sums split. For the auto and home claims, $E[\max(X, Y)] = 0.8$, but $\max(E[X], E[Y]) = 0.70$. In the same way, $E[Y/X]$ is not $E[Y]/E[X]$. A function that is not a sum is weighted cell by cell.
