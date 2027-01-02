---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:cff16ee7ba35e8e8ccaadb265130b21114554ce9974e22564e08e90d553a3dc4
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Ch. 6 §6.1, Thm 6.11 E(φ(X)) = integral φ f, PDF pp.233, 278 (printed 225, 270), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.1 Definitions and Basic Properties of expected value, definitions (discrete, continuous, mixed), change of variables, linearity without independence, increasing property, symmetry E(X)=a, E(X|A), sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "Siegrist (randomservices.org), 4.9 Expected Value as an Integral, E(X) = integral P(X>x) dx; for values in N, E(X^n) = sum [k^n-(k-1)^n] P(X>=k), sha256:13db7b0f6f791843abcef65cf16e1214b8e745e3f9eeac74e01cc96fa3a032bc — https://www.randomservices.org/random/expect/Integral.html"
    - "SOA Exam C tables (Loss Models Appendix A excerpts), A.3.3.1 Exponential, PDF p.11; Poisson p_0 = e^{-λ}, E[N] = λ, PDF p.14, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Exam FAM-L sample solutions (October 2024), Question 6.20, EPV(premiums) = P + P v p_x + P v^2 {}_2p_x, PDF p.44, sha256:68e8cc7c977cb44ab10909508a1c26d7e1cb02ccecee5761abaec1240f85d48f — https://www.soa.org/globalassets/assets/files/edu/2024/fall/solutions/2024-10-exam-fam-l-sample-solutions.pdf"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.9 Expected Value as an Integral: X nonnegative ⇒ E(X) = ∫₀^∞ P(X > x) dx; X with values in N ⇒ E(X) = Σ_{k≥1} P(X ≥ k), read 2027-01-02, sha256:13db7b0f6f791843abcef65cf16e1214b8e745e3f9eeac74e01cc96fa3a032bc — https://www.randomservices.org/random/expect/Integral.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Expected Value.md
---

![[Media/Figures/Expected_Value.svg|340]]

> [!why] What an expected value is for
> An expected value is for knowing what happens on average when you can't predict any one result. Suppose a game pays 6 when a die shows 6, and nothing otherwise. You can't know what one play will pay, but over thousands of plays, the game pays about 1 per play. The expected value is that long-run average. An insurer needs the same kind of average to set a price that covers its claims.

An **Expected Value** is the probability-weighted average of the values a [[Random Variable|random variable]] $X$ can take. For a [[Discrete Random Variable|discrete]] $X$ with probability function $f(x)$, the expected value $E[X]$, also called the mean $\mu$, is

> $$E[X] = \sum_x x\,f(x)$$

For a [[Continuous Random Variable|continuous]] $X$ with [[Probability Density Function (PDF)|density]] $f(x)$, it is

> $$E[X] = \int_{-\infty}^{\infty} x\,f(x)\,dx$$

- The integral runs over the support of $X$, where $f(x) > 0$.

The sum or integral must converge, or $X$ has no expected value.

If a density is symmetric about a point $c$, that is $f(c + t) = f(c - t)$ for all $t$, and $E[X]$ exists, then $E[X] = c$.

> [!idea] The idea
> The expected value is the balance point of a distribution, the level the average of many independent repetitions settles at.

> [!example]- A claim costs 0, 100 or 500 with probabilities 0.5, 0.3 and 0.2. What is the expected cost of a claim? {Example}
>
> | $x$ | $f(x)$ | $x\,f(x)$ |
> | --- | --- | --- |
> | 0 | 0.5 | 0 |
> | 100 | 0.3 | 30 |
> | 500 | 0.2 | 100 |
>
> - Each value is weighted by its probability, and the products are added.
> - The expected cost is $E[X] = 0 + 30 + 100 = 130$.
> - No single claim costs 130. It is the average over many claims.

> [!example]- A loss ratio $X$ has density $f(x) = 3x^2$ for $0 \leq x \leq 1$. What is $E[X]$? {Example}
> - The support is $[0, 1]$, so the integral runs from 0 to 1.
> - $E[X] = \int_0^1 x \cdot 3x^2\,dx = \int_0^1 3x^3\,dx$.
> - $E[X] = \frac{3}{4} = 0.75$.

## The expected value of a function

The expected value of a function $g(X)$ weights each value of $g$ by the probability of the $x$ that gives it:

> $$E[g(X)] = \sum_x g(x)\,f(x)$$

- For a continuous $X$, the sum is the integral $\int g(x)\,f(x)\,dx$.

The distribution of $g(X)$ itself is found by [[Transformations of Random Variables|transforming]] $X$, but its expected value needs only the distribution of $X$. A payment of $c$ made only if an event occurs has expected value $c$ times the probability of the event. With interest, $c$ is the payment's present value, which is how each payment of a [[Life Annuity|life annuity]] is valued.

> [!example]- What is the expected payment? {Example}
> A claim costs 0, 100 or 500 with probabilities 0.5, 0.3 and 0.2. A policy pays the claim less a deductible of 50, or nothing.
>
> > [!answer]-
> > - The payment $g(X) = \max(X - 50, 0)$ is 0, 50 or 450.
> > - Each payment is weighted by the probability of its claim: $0(0.5) + 50(0.3) + 450(0.2)$.
> > - The expected payment is $15 + 90 = 105$.

> [!trap] $E[g(X)]$ is not $g(E[X])$
> Putting the mean into the payment gives $\max(130 - 50, 0) = 80$, not 105. It treats every claim as costing 130. Average $g$ over the distribution, unless $g$ is linear.

## Linearity of expected value

For constants $a$, $b$ and $c$ and any random variables $X$ and $Y$, the expected value of a linear combination is

> $$E[aX + bY + c] = aE[X] + bE[Y] + c$$

- $X$ and $Y$ need not be [[Independent Random Variables|independent]].

The expected value of a total is the total of the expected values. If $X \leq Y$ for every outcome, then $E[X] \leq E[Y]$.

> [!example]- What is the expected cost of a claim, and of two such claims? {Example}
> A claim has mean 130. Next year every claim rises 10% and a handling fee of 20 is added.
>
> > [!answer]-
> > - The cost of a claim is $1.1X + 20$.
> > - Its expected cost is $1.1(130) + 20 = 163$.
> > - Two claims have expected total $163 + 163 = 326$, whether or not they are independent.

## The expected value given an event

The expected value of $X$ given that $X$ exceeds a value $d$ averages over those values only, each weighted by its [[Conditional Probability|conditional probability]]:

> $$E[X \mid X > d] = \frac{\sum_{x > d} x\,f(x)}{P(X > d)}$$

- For a continuous $X$, the sum is the integral of $x\,f(x)$ from $d$ up.

> [!example]- A payment is 0, 50 or 450 with probabilities 0.5, 0.3 and 0.2. What is the expected payment, given that a payment is made? {Example}
> - The payments above 0 contribute $50(0.3) + 450(0.2) = 105$.
> - The probability of a payment above 0 is $0.3 + 0.2 = 0.5$.
> - The expected payment given a payment is $\frac{105}{0.5} = 210$.

## The expected value from the survival function

For a random variable $X \geq 0$, the expected value is the area under the survival function $1 - F(x)$:

> $$E[X] = \int_0^{\infty} \big[1 - F(x)\big]\,dx \quad \text{for } X \ge 0$$

- $F$ is the [[Cumulative Distribution Function (CDF)|CDF]] of $X$.

For a count $N$ on $0, 1, 2, \ldots$, the integral becomes a sum:

> $$E[N] = \sum_{k=0}^{\infty} P(N > k) \quad \text{for a count } N$$

> [!example]- A claim costs 0, 100 or 500 with probabilities 0.5, 0.3 and 0.2. What is its expected value from the survival function? {Example}
> - $1 - F(x) = 0.5$ for $0 \leq x < 100$, because only claims of 100 or 500 exceed $x$.
> - $1 - F(x) = 0.2$ for $100 \leq x < 500$, and 0 from 500 on.
> - The area is $0.5(100) + 0.2(400) = 130$, the same as before.

## The expected excess of a count

For a count $N$ on $0, 1, 2, \ldots$, the expected excess over 1 is

> $$E[\max(N - 1, 0)] = E[N] - 1 + P(N = 0)$$

Extending the sum of $(n - 1)\,P(N = n)$ over $n \ge 1$ to include $n = 0$ gives $E[N - 1] = E[N] - 1$. That adds the term $-P(N = 0)$, which the excess never pays, so $P(N = 0)$ is added back.

In general $\max(N - d, 0) = N - \min(N, d)$. The [[Limited Expected Value|limited expected value]] of $N$ at $d$ is $E[\min(N, d)] = \sum_{k=0}^{d-1} P(N > k)$.

> [!example]- A count $N$ is Poisson with mean 2. What is $E[\max(N - 1, 0)]$? {Example}
> - $E[N] = 2$ and $P(N = 0) = e^{-2} = 0.1353$.
> - $E[\max(N - 1, 0)] = 2 - 1 + 0.1353 = 1.1353$.
