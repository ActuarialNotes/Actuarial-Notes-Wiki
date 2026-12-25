---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:f6e424ad60a211ae05c2678bb39010e60b019009da3476ff1c6c59858a48d5e4
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Generating Functions, sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html"
    - "SOA, Tables for Exam C (Fall 2009), B.2.1.1 to B.2.1.4, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "Frees et al., Loss Data Analytics, chapter 5, Aggregate Loss Models, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Probability Generating Function.md
---

A **Probability Generating Function** of a [[Random Variable|random variable]] $N$ that takes only the values 0, 1, 2, … is the [[Expected Value|expected value]] of $z^N$ as a function of the number $z$. It is

> $$P_N(z) = E[z^N] = \sum_{k=0}^{\infty} p_k z^k$$

- $p_k$ is $\Pr(N = k)$.

Every probability generating function has $P_N(1) = 1$ and is finite at least for $|z| \le 1$.

> [!example]- A policy has 0, 1 or 2 claims with probabilities 0.5, 0.3 and 0.2. What is its probability generating function? {Example}
> - The probability of $k$ claims is the coefficient of $z^k$.
> - $P_N(z) = 0.5 + 0.3z + 0.2z^2$.

## Probabilities

The function holds the whole distribution. The probability of $k$ is the coefficient of $z^k$, which is also a derivative at 0:

> $$p_k = \frac{P_N^{(k)}(0)}{k!}$$

So $p_0 = P_N(0)$ and $p_1 = P_N'(0)$.

> [!example]- $P_N(z) = (0.7 + 0.3z)^2$. What is $\Pr(N = 1)$? {Example}
> - The derivative is $P_N'(z) = 2(0.3)(0.7 + 0.3z)$.
> - $\Pr(N = 1) = P_N'(0) = 2(0.3)(0.7) = 0.42$.
> - Expanding gives the same: $0.49 + 0.42z + 0.09z^2$.

## Factorial moments

Derivatives at 1 give the factorial moments:

> $$P_N^{(n)}(1) = E\big[N(N-1)\cdots(N-n+1)\big]$$

The first is the mean, $P_N'(1) = E[N]$. The second is $P_N''(1) = E[N(N-1)]$, so the [[Variance|variance]] is

> $$\text{Var}(N) = P_N''(1) + P_N'(1) - P_N'(1)^2$$

> [!example]- $P_N(z) = 0.5 + 0.3z + 0.2z^2$. What are the mean and variance of $N$? {Example}
> - $P_N'(z) = 0.3 + 0.4z$, so $E[N] = P_N'(1) = 0.7$.
> - $P_N''(z) = 0.4$, so $E[N(N-1)] = 0.4$.
> - $\text{Var}(N) = 0.4 + 0.7 - 0.7^2 = 0.61$.

## Common claim count distributions

| Distribution | $P_N(z)$ |
| :--- | :--- |
| [[Poisson Distribution\|Poisson]], mean $\lambda$ | $e^{\lambda(z - 1)}$ |
| [[Binomial Distribution\|Binomial]], $m$ trials with probability $q$ | $\big(1 + q(z - 1)\big)^m$ |
| [[Negative Binomial Distribution\|Negative binomial]], parameters $r$ and $\beta$ | $\big(1 - \beta(z - 1)\big)^{-r}$ |

## Sums of independent random variables

If $N_1$ and $N_2$ are [[Independent Random Variables|independent]], the probability generating function of their sum is the product

> $$P_{N_1+N_2}(z) = P_{N_1}(z)\,P_{N_2}(z)$$

> [!example]- Two independent policies have Poisson claim counts with means 2 and 3. What is the distribution of their total claims? {Example}
> - The product is $e^{2(z-1)}\,e^{3(z-1)} = e^{5(z-1)}$.
> - This is the Poisson's function with mean 5, so the total is Poisson with mean 5.

## Compound distributions

Let $S = X_1 + \cdots + X_N$, where the claims $X_i$ are independent with the same distribution and independent of the count $N$. If each claim is a whole number, then

> $$P_S(z) = P_N\big(P_X(z)\big)$$

For any claim size, the [[Moment Generating Function|moment generating function]] of $S$ is $M_S(t) = P_N\big(M_X(t)\big)$. This is the function of an [[Aggregate Loss Model|aggregate loss]].

> [!example]- $N$ is Poisson with mean 2, and each claim is 0 or 1 with probability 0.5. What is the distribution of $S$? {Example}
> - $P_X(z) = 0.5 + 0.5z$.
> - $P_S(z) = e^{2(P_X(z) - 1)} = e^{2(0.5z - 0.5)} = e^{z - 1}$.
> - So $S$ is Poisson with mean 1.

The two generating functions of one variable are linked by $M_N(t) = P_N(e^t)$.

> [!trap] Evaluating at the wrong point
> Probabilities come from derivatives at $z = 0$, and moments from derivatives at $z = 1$. The second derivative at 1 is $E[N(N-1)]$, not $E[N^2]$: add the mean to get $E[N^2]$.
