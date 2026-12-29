---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:6ee24436c0e13bb862d0882cbaec333b7e6b5fd81cc56cc54e79133af53fa8e0
  sources:
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.10 §10.2.1 (moments; Examples 10.2.1-10.2.3; lognormal has every moment but no moment generating function), §10.2.2 Definition 10.2 (limiting ratio, density form by L'Hôpital's rule), Example 10.3.9 (Pareto mean excess), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html"
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.3 §3.2.2 (Pareto hazard rate decreasing, a sign of a heavy tail), §3.2.3 (Weibull), §3.4.1 (exponential excess keeps its mean), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "CAS Exam MAS-I Tables, Pareto, PDF p.10; Weibull and exponential, PDF p.12; lognormal, PDF p.13, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "Bahnemann, Distributions for Actuaries (CAS Monograph 2), §5.2, Figure 5.1 (mean excess by family), PDF p.158; Example 5.2 (Pareto), PDF p.156, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
    - "Pishro-Nik, Introduction to Probability, §6.2.3 Chernoff bounds (P(X ≥ a) ≤ e^(-sa) M(s) for s > 0), sha256:31291592b9aa21a62ffd0950acdd113f4bc0a6f88ef3d3735526063aa96757f0 — https://www.probabilitycourse.com/chapter6/6_2_3_chernoff_bounds.php"
    - "Siegrist, Random: The Gamma Distribution, moment generating function finite for t < 1/b, every shape, sha256:24d8bfbac0c1cdc05848961605509fb8cc7f4182127be1ff73bf9be78fedfeb6 — https://www.randomservices.org/random/special/Gamma.html"
    - "Siegrist, Random: The Weibull Distribution, failure rate decreasing for shape below 1, constant at 1, increasing above 1; moments of all orders, sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html"
    - "Siegrist, Random: The LogNormal Distribution, finite moments of all orders, moment generating function infinite at any positive number, sha256:cec8c0b516a0fcc03bb953f82c186e3faa8ec2eee2479caf48df2850bfe2c51c — https://www.randomservices.org/random/special/LogNormal.html"
    - "Wikipedia, Heavy-tailed distribution, definition by the moment generating function; lognormal and Weibull with shape below 1 listed, sha256:04a439857f31b7e82b0aee82606a13b95e6b72466af65d5d480647ae7ab5501a — https://en.wikipedia.org/wiki/Heavy-tailed_distribution"
    - "CAS Exam MAS-I Content Outline 2026, Tse §2.4 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Tail Weight.md
---

**Tail Weight** is the amount of probability that a [[Severity Distribution|severity distribution]] places on very large losses, measured by how slowly its survival function $S(x) = 1 - F(x)$ falls to 0. A heavy-tailed distribution, such as the [[Pareto Distribution|Pareto]], makes large losses far more likely than a light-tailed one, such as the [[Gamma|gamma]]. Two distributions are compared by the limit of the ratio of their survival functions, which by L'Hôpital's rule is also the limit of the ratio of their densities:

> $$\lim_{x \to \infty} \frac{S_1(x)}{S_2(x)} = \lim_{x \to \infty} \frac{f_1(x)}{f_2(x)}$$

- $S_1$, $f_1$ and $S_2$, $f_2$ are the survival functions and densities of the two distributions.

If the limit is $\infty$, the first distribution has the heavier tail. If it is a positive constant, the two tails are equally heavy. If it is 0, the first distribution has the lighter tail.

> [!example]- What is the probability that a loss exceeds 10,000 under each model, and which tail is heavier? {Example}
> Losses are either exponential with mean 1,000 or Pareto with $\alpha = 3$ and $\theta = 2{,}000$, which also has mean 1,000.
>
> > [!answer]-
> > - Under the Pareto, $S(10{,}000) = (2{,}000/12{,}000)^3 = 0.00463$.
> > - Under the exponential, $S(10{,}000) = e^{-10} = 0.0000454$, about 100 times smaller.
> > - The ratio $\frac{(2{,}000)^3\,e^{x/1{,}000}}{(x + 2{,}000)^3}$ grows without bound, because an exponential grows faster than any polynomial, so the Pareto has the heavier tail.

## Existence of moments

The fewer positive moments $E[X^k]$ are finite, the heavier the tail. The gamma, [[Weibull Distribution|Weibull]] and [[Lognormal Distribution|lognormal]] distributions have every positive moment. The Pareto has $E[X^k] < \infty$ only for $k < \alpha$, so a smaller $\alpha$ gives a heavier tail.

## Existence of the moment generating function

A distribution has a moment generating function $M(t) = E[e^{tX}]$ that is finite for some $t > 0$ only if its survival function decays at least as fast as an exponential. The gamma distribution has one for every shape. The Pareto, the lognormal and the Weibull with $\tau < 1$ have none, so they are heavy-tailed by this measure, although the lognormal and the Weibull with $\tau < 1$ have every moment.

## Hazard rate and mean excess loss

A decreasing [[Hazard Rate|hazard rate]] indicates a heavy tail, and an increasing hazard rate indicates a light tail. The [[Mean Excess Loss|mean excess loss]] is the expected amount by which a loss that exceeds $d$ exceeds it:

> $$e(d) = E[X - d \mid X > d]$$

An increasing mean excess loss indicates a heavy tail. The [[Exponential Distribution|exponential distribution]] has a constant hazard rate and a constant mean excess loss. The Pareto has hazard rate $h(x) = \alpha/(x + \theta)$ and mean excess loss $e(d) = (d + \theta)/(\alpha - 1)$, which rises in a straight line. The Weibull with $\tau < 1$ has a decreasing hazard rate and an increasing mean excess loss.

> [!example]- For the Pareto with $\alpha = 3$ and $\theta = 2{,}000$, what are the hazard rate and the mean excess loss at 0, 1,000 and 10,000? {Example}
> - The hazard rate is $h(d) = 3/(d + 2{,}000)$, and the mean excess loss is $e(d) = (d + 2{,}000)/2$.
>
> | $d$ | $h(d)$ | $e(d)$ |
> | --- | --- | --- |
> | 0 | 0.00150 | 1,000 |
> | 1,000 | 0.00100 | 1,500 |
> | 10,000 | 0.00025 | 6,000 |
>
> - The hazard rate decreases and the mean excess loss increases, so the Pareto has a heavy tail. An exponential with mean 1,000 has $h(d) = 0.001$ and $e(d) = 1{,}000$ at every $d$.

## Order of the common severity distributions

From the lightest tail to the heaviest, the common severity distributions are ordered:

1. The Weibull with $\tau > 1$, whose survival function $e^{-(x/\theta)^\tau}$ decays faster than any exponential.
2. The exponential, whose survival function $e^{-x/\theta}$ decays exponentially.
3. The lognormal, whose log-survival function decays like $-(\ln x)^2/(2\sigma^2)$, more slowly than any exponential and faster than any power of $x$.
4. The Pareto, whose survival function decays like the power $(\theta/x)^\alpha$.

> [!trap] Comparing tails by the mean
> Two distributions with the same mean can have very different tails. The exponential with mean 1,000 and the Pareto with $\alpha = 3$ and $\theta = 2{,}000$ have equal means, but a loss above 10,000 is about 100 times as likely under the Pareto.
