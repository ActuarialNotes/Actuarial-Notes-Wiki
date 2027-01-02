---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:d54313fd8eb60a66be2388c141c2776235df2f6b8dd2706c6063d08ab028ab66
  sources:
    - "CAS, Tables for Exam MAS-I, PDF pp.9-10 and 14, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "Bahnemann, Distributions for Actuaries (CAS Monograph 2), 5.2 Excess Severity, PDF pp.157-158, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pareto Distribution.md
---

A **Pareto Distribution** is a continuous distribution on $(0, \infty)$ with shape parameter $\alpha > 0$ and scale parameter $\theta > 0$. Its survival function is

> $$S(x) = \left(\frac{\theta}{x + \theta}\right)^{\alpha}$$

Its distribution function is $F(x) = 1 - S(x)$, and its density is

> $$f(x) = \frac{\alpha\,\theta^{\alpha}}{(x + \theta)^{\alpha + 1}}$$

- $x > 0$.

The Pareto distribution is a model for heavy-tailed claim severities, such as liability losses. Exam 8 readings write $\beta$ in place of $\theta$. Setting $F(x) = U$ for a uniform random number $U$ gives the [[Inversion Method|inversion]] formula $x = \theta\left[(1 - U)^{-1/\alpha} - 1\right]$.

> [!example]- Losses follow a Pareto distribution with $\alpha = 3$ and $\theta = 2{,}000$. What is the probability that a loss exceeds 1,000, and what is the median loss? {Example}
> - The probability is $S(1{,}000) = \left(\frac{2{,}000}{3{,}000}\right)^3 = 0.2963$.
> - The median $x$ solves $\left(\frac{2{,}000}{x + 2{,}000}\right)^3 = 0.5$, so $x + 2{,}000 = 2{,}000 \times 2^{1/3}$.
> - The median is $x = 2{,}000\left(2^{1/3} - 1\right) = 519.84$.

## Moments of the Pareto distribution

For a positive integer $k < \alpha$, the $k$th moment of the Pareto distribution is

> $$
> \begin{aligned}
> & E[X^k] = \frac{\theta^k\,k!}{(\alpha - 1)(\alpha - 2)\cdots(\alpha - k)} \\
> & \text{for a positive integer } k < \alpha
> \end{aligned}
> $$

The mean is $\theta/(\alpha - 1)$ for $\alpha > 1$, and the variance is $\frac{\alpha\,\theta^2}{(\alpha - 1)^2(\alpha - 2)}$ for $\alpha > 2$. The $k$th moment is infinite when $k \ge \alpha$, so a Pareto with $\alpha \le 2$ has an infinite variance. Its survival function decays like a power of $x$, so the Pareto has a heavy [[Tail Weight|tail]], and a smaller $\alpha$ gives a heavier tail. Sample moments of data from such a distribution are erratic.

> [!example]- Losses follow a Pareto distribution with $\alpha = 3$ and $\theta = 2{,}000$. What are the mean and the variance of a loss? {Example}
> - The mean is $E[X] = \frac{2{,}000}{3 - 1} = 1{,}000$.
> - The second moment is $E[X^2] = \frac{2{,}000^2 \times 2}{2 \times 1} = 4{,}000{,}000$.
> - The variance is $4{,}000{,}000 - 1{,}000^2 = 3{,}000{,}000$.

## Limited expected value of the Pareto distribution

For $\alpha \ne 1$, the [[Limited Expected Value|limited expected value]] of the Pareto distribution at $u$ is

> $$E[X \wedge u] = \frac{\theta}{\alpha - 1}\left[1 - \left(\frac{\theta}{u + \theta}\right)^{\alpha - 1}\right] \quad \text{for } \alpha \ne 1$$

> [!example]- Losses follow a Pareto distribution with $\alpha = 3$ and $\theta = 2{,}000$. What is the expected payment per loss under a policy limit of 3,000? {Example}
> - The ratio is $\frac{\theta}{u + \theta} = \frac{2{,}000}{5{,}000} = 0.4$.
> - $E[X \wedge 3{,}000] = 1{,}000\left(1 - 0.4^2\right) = 840$.

## Excess over a deductible

Given $X > d$, the excess $X - d$ has survival function $S(y + d)/S(d)$. For the Pareto distribution it is again Pareto, with the same shape $\alpha$ and scale $\theta + d$. The [[Mean Excess Loss|mean excess loss]], the expected payment per payment under an ordinary [[Deductible|deductible]] $d$, is therefore

> $$e(d) = \frac{d + \theta}{\alpha - 1} \quad \text{for } \alpha > 1$$

- $\alpha > 1$.

The mean excess loss increases in a straight line as $d$ increases.

> [!example]- What is the expected payment per payment, and what is the probability that a payment exceeds 1,000? {Example}
> Losses follow a Pareto distribution with $\alpha = 3$ and $\theta = 2{,}000$. A policy has an ordinary deductible of 1,000.
>
> > [!answer]-
> > - The payment per payment is Pareto with $\alpha = 3$ and scale $2{,}000 + 1{,}000 = 3{,}000$.
> > - The expected payment per payment is $e(1{,}000) = \frac{3{,}000}{2} = 1{,}500$.
> > - The probability that a payment exceeds 1,000 is $\left(\frac{3{,}000}{4{,}000}\right)^3 = 0.4219$.

## Single-parameter Pareto distribution

The [[Single-Parameter Pareto Distribution|single-parameter Pareto distribution]] takes values above $\theta$, and its distribution function is

> $$F(x) = 1 - \left(\frac{\theta}{x}\right)^{\alpha} \quad \text{for } x > \theta$$

- $x > \theta$.

If $Y$ has the single-parameter Pareto distribution, then $Y - \theta$ has the Pareto distribution with the same $\alpha$ and $\theta$.

> [!trap] Using the single-parameter survival function for the Pareto
> The Pareto survival function divides $\theta$ by $x + \theta$, not by $x$. With $\alpha = 3$ and $\theta = 2{,}000$, $P(X > 3{,}000) = (2{,}000/5{,}000)^3 = 0.064$, not $(2{,}000/3{,}000)^3 = 0.2963$.
