---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:4a87ce3bf99de11307434b2876470f31098ed62860c299219090571315bc9d7b
  sources:
    - "Siegrist (randomservices.org), 3.1 Discrete Distributions, discrete distribution on a countable set, f(x)=P(X=x), sums to 1, sha256:5e0c93156553d2ef42ae0822655df7b395f7b555f4e9940c2519be1ad294fc04 — https://www.randomservices.org/random/dist/Discrete.html"
    - "Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, discrete CDF is a step function with jump f(x) at x, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.1 Definitions and Basic Properties of expected value, discrete expected value and change of variables E[r(X)] = sum r(x) f(x), sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Def. 6.3 and Thm 6.6 Var = E(X^2) - mu^2, PDF pp.265-266 (printed 257-258), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist (randomservices.org), 3.7 Transformations of Random Variables, Sums and Convolution: distribution of X+Y for independent X, Y, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Discrete Random Variable.md
---

A **Discrete Random Variable** is a [[Random Variable|random variable]] whose possible values form a finite or countably infinite set. The probability that a discrete random variable $X$ takes the value $x$ is its [[Probability Mass Function (PMF)|probability mass function]]:

> $$f(x) = P(X = x)$$

- $f(x) \ge 0$ for every $x$, and $\sum_x f(x) = 1$.

> [!example]- A policyholder's number of claims $X$ in a year is 0, 1, 2 or 3 with probabilities 0.60, 0.25, 0.10 and $f(3)$. What is $f(3)$? {Example}
> - The probabilities must add to 1.
> - $f(3)$ is $1 - 0.60 - 0.25 - 0.10$, which is $0.05$.

## Probabilities of events

The probability of an event is the sum of $f$ over the values in it. The [[Cumulative Distribution Function (CDF)|cumulative distribution function]] is

> $$F(x) = P(X \le x) = \sum_{k \le x} f(k)$$

Each value carries its own probability, so whether an endpoint is included matters: $P(X \le k) = P(X < k) + f(k)$.

For an integer-valued $X$ and a number $x$ that is not an integer, $P(X > x) = P(X \ge \lceil x \rceil)$, where $\lceil x \rceil$ is the next integer above $x$. More claims than a mean of 0.6 means at least 1 claim.

> [!example]- For the claim count above, what are the probabilities of fewer than 2 claims and of at least 2 claims? {Example}
> - "Fewer than 2" is $X \le 1$, so its probability is $F(1) = 0.60 + 0.25$, which is $0.85$.
> - "At least 2" is its complement, $1 - 0.85 = 0.15$.

> [!trap] Strict or weak inequality
> "Fewer than 2 claims" is $P(X \le 1) = 0.85$. Reading it as $P(X \le 2) = 0.95$ adds $f(2) = 0.10$. Write "fewer than", "at most" and "at least" as a set of values before summing.

## Expected value of a function

The [[Expected Value|expected value]] of a function $g(X)$ weights each value $g(x)$ by its probability:

> $$E[g(X)] = \sum_x g(x)\,f(x)$$

> [!example]- For the claim count above, what are $E[X]$, $E[X^2]$ and the variance? {Example}
> - $E[X]$ is $1(0.25) + 2(0.10) + 3(0.05)$, which is $0.60$.
> - With $g(x) = x^2$, $E[X^2]$ is $1(0.25) + 4(0.10) + 9(0.05)$, which is $1.10$.
> - The [[Variance|variance]] is $E[X^2] - (E[X])^2$, which is $1.10 - 0.60^2 = 0.74$.

## Sum of two independent discrete random variables

The probability that the sum of independent discrete random variables $X$ and $Y$ equals $s$ adds every pair of values that sums to $s$:

> $$P(X + Y = s) = \sum_x P(X = x)\,P(Y = s - x)$$

> [!example]- What is the probability that the total is at least 2? {Example}
> The claim count $X$ above and an independent count $Y$, with $P(Y = 0) = 0.7$ and $P(Y = 1) = 0.3$, are added.
>
> > [!answer]-
> > - $P(X + Y = 0) = 0.60(0.7) = 0.420$.
> > - $P(X + Y = 1)$ is $0.25(0.7) + 0.60(0.3)$, which is $0.355$.
> > - $P(X + Y \ge 2)$ is $1 - 0.420 - 0.355$, which is $0.225$.

When $X$ and $Y$ are not independent, each pair's probability comes from their [[Joint Probability Function|joint probability function]] instead of the product.
