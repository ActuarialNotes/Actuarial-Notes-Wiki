---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:bccf643a142caa4807dc2a99bcda916cb6126b0f0eb30db2f22cf8a97244bf61
  sources:
    - "CAS Exam MAS-I Tables, A.2.4.1 Pareto (f, F, integer-k moments, limited expected value for α ≠ 1), PDF p.10; A.4.1.4 single-parameter Pareto, PDF p.14, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.3 §3.2.2 (moments exist only for k < α; mean, variance; heavy tail, large casualty losses), §3.4.1 (payment per payment is Pareto with α and θ + d), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.10 Example 10.2.3 (smaller α, heavier tail), Example 10.3.9 eq. 10.8 (percentile θ[(1 - q)^(-1/α) - 1]), sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html"
    - "Bahnemann, Distributions for Actuaries (CAS Monograph 2), §2.5 eqs. 2.45-2.47 (shifted Pareto from the single-parameter Pareto, scale written β), PDF p.69; Example 5.2 (excess is Pareto with α and d + β; mean (d + β)/(α - 1)), PDF p.156, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
    - "Taleb, Statistical Consequences of Fat Tails (arXiv:2001.10488), PDF pp.49, 68 (sample mean unreliable, and Pareto moments statistically unstable, under thick tails), sha256:758e18b7337840104db93296144d67cf5514bf2de128fe557dc84bc32a0ad567 — https://arxiv.org/pdf/2001.10488"
    - "CAS Exam MAS-I Content Outline 2026, Tse §§2.2-2.5 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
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

> $$E[X^k] = \frac{\theta^k\,k!}{(\alpha - 1)(\alpha - 2)\cdots(\alpha - k)}$$

The mean is $\theta/(\alpha - 1)$ for $\alpha > 1$, and the variance is $\frac{\alpha\,\theta^2}{(\alpha - 1)^2(\alpha - 2)}$ for $\alpha > 2$. The $k$th moment is infinite when $k \ge \alpha$, so a Pareto with $\alpha \le 2$ has an infinite variance. Its survival function decays like a power of $x$, so the Pareto has a heavy [[Tail Weight|tail]], and a smaller $\alpha$ gives a heavier tail. Sample moments of data from such a distribution are erratic.

> [!example]- Losses follow a Pareto distribution with $\alpha = 3$ and $\theta = 2{,}000$. What are the mean and the variance of a loss? {Example}
> - The mean is $E[X] = \frac{2{,}000}{3 - 1} = 1{,}000$.
> - The second moment is $E[X^2] = \frac{2{,}000^2 \times 2}{2 \times 1} = 4{,}000{,}000$.
> - The variance is $4{,}000{,}000 - 1{,}000^2 = 3{,}000{,}000$.

## Limited expected value of the Pareto distribution

For $\alpha \ne 1$, the [[Limited Expected Value|limited expected value]] of the Pareto distribution at $u$ is

> $$E[X \wedge u] = \frac{\theta}{\alpha - 1}\left[1 - \left(\frac{\theta}{u + \theta}\right)^{\alpha - 1}\right]$$

> [!example]- Losses follow a Pareto distribution with $\alpha = 3$ and $\theta = 2{,}000$. What is the expected payment per loss under a policy limit of 3,000? {Example}
> - The ratio is $\frac{\theta}{u + \theta} = \frac{2{,}000}{5{,}000} = 0.4$.
> - $E[X \wedge 3{,}000] = 1{,}000\left(1 - 0.4^2\right) = 840$.

## Excess over a deductible

Given $X > d$, the excess $X - d$ has survival function $S(y + d)/S(d)$. For the Pareto distribution it is again Pareto, with the same shape $\alpha$ and scale $\theta + d$. The [[Mean Excess Loss|mean excess loss]], the expected payment per payment under an ordinary [[Deductible|deductible]] $d$, is therefore

> $$e(d) = \frac{d + \theta}{\alpha - 1}$$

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

> $$F(x) = 1 - \left(\frac{\theta}{x}\right)^{\alpha}$$

- $x > \theta$.

If $Y$ has the single-parameter Pareto distribution, then $Y - \theta$ has the Pareto distribution with the same $\alpha$ and $\theta$.

> [!trap] Using the single-parameter survival function for the Pareto
> The Pareto survival function divides $\theta$ by $x + \theta$, not by $x$. With $\alpha = 3$ and $\theta = 2{,}000$, $P(X > 3{,}000) = (2{,}000/5{,}000)^3 = 0.064$, not $(2{,}000/3{,}000)^3 = 0.2963$.
