---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f02d751445227895ecd2ddc28931d0365854eb4e5a7a259f735846aeab65da12
  sources:
    - "Loss Data Analytics, Ch. Experience Rating Using Credibility Theory, 9.5.1 Gamma-Poisson Model, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mixing Distribution.md
---

A **Mixing Distribution** is the distribution of a parameter that varies randomly from risk to risk across an [[Insurance Portfolio|insurance portfolio]]. In a [[Mixed Poisson Process|mixed Poisson process]] it is the distribution of the rate $\Lambda$, and the distribution of the number of events for a risk selected at random is a [[Mixture Distribution|mixture]] of Poisson distributions. When $\Lambda$ takes the values $\lambda_1, \lambda_2, \ldots$, the probability of $k$ events by time $t$ is

> $$P(N(t) = k) = \sum_j P(\Lambda = \lambda_j)\,\frac{e^{-\lambda_j t}(\lambda_j t)^k}{k!}$$

When $\Lambda$ is continuous with density $g(\lambda)$, the sum becomes an integral:

> $$P(N(t) = k) = \int_0^\infty \frac{e^{-\lambda t}(\lambda t)^k}{k!}\,g(\lambda)\,d\lambda$$

The mean of any function of $\Lambda$ is weighted the same way. For example, $E[\Lambda] = \sum_j \lambda_j P(\Lambda = \lambda_j)$ for a discrete mixing distribution.

> [!example]- What is the probability that a driver selected at random has no claims in a year? {Example}
> In a motor portfolio, 75% of drivers have a claim rate of 0.2 per year and 25% have a rate of 0.8 per year.
>
> > [!answer]-
> > - A driver with rate 0.2 has no claims with probability $e^{-0.2} = 0.81873$.
> > - A driver with rate 0.8 has no claims with probability $e^{-0.8} = 0.44933$.
> > - Weighting by the mixing distribution, $P(N(1) = 0) = 0.75(0.81873) + 0.25(0.44933)$.
> > - The probability is $0.61405 + 0.11233 = 0.7264$.

## Gamma mixing distribution

When the mixing distribution is [[Gamma|gamma]] with shape $\alpha$ and scale $\theta$, the number of events by time $t$ is [[Negative Binomial Distribution#The form used on later exams|negative binomial]] with $r = \alpha$ and $\beta = \theta t$. The probability of $k$ events is

> $$P(N(t) = k) = \binom{k + \alpha - 1}{k}\frac{(\theta t)^k}{(1 + \theta t)^{\alpha + k}}$$

Its mean is $\alpha\theta t$ and its variance is $\alpha\theta t(1 + \theta t)$, which is greater than the mean.

> [!example]- What are the probabilities of 0 and 1 claims next year, and how do they compare with a Poisson count with the same mean? {Example}
> Annual claim rates across a portfolio are gamma distributed with $\alpha = 2$ and $\theta = 0.1$. An insured is selected at random.
>
> > [!answer]-
> > - The number of claims is negative binomial with $r = 2$ and $\beta = 0.1$, with mean $0.2$.
> > - The probability of 0 claims is $\frac{1}{1.1^{2}} = 0.8264$.
> > - The probability of 1 claim is $\binom{2}{1}\frac{0.1}{1.1^{3}} = 0.1503$.
> > - A Poisson count with mean 0.2 gives $e^{-0.2} = 0.8187$ and $0.2e^{-0.2} = 0.1637$.
> > - The mixture puts more probability on 0 claims and on large numbers of claims, and its variance is $2(0.1)(1.1) = 0.22$ against 0.2.

## Updating the mixing distribution

The mixing distribution is the prior distribution of a risk's rate. After the risk has $n$ events by time $t$, [[Bayes Theorem|Bayes' theorem]] gives the [[Posterior Distribution|posterior distribution]] of its rate. For a discrete mixing distribution, the posterior probability of the rate $\lambda_j$ is

> $$P(\Lambda = \lambda_j \mid N(t) = n) = \frac{P(\Lambda = \lambda_j)\,e^{-\lambda_j t}\lambda_j^n}{\sum_i P(\Lambda = \lambda_i)\,e^{-\lambda_i t}\lambda_i^n}$$

The expected number of events in a future period is the posterior mean of the rate multiplied by the length of the period. For a group of identical risks, it is multiplied by the number of risks as well.

> [!example]- What is the probability that the driver has rate 0.8, and what is the driver's expected number of claims next year? {Example}
> In the motor portfolio above, a driver has exactly 1 claim in a year.
>
> > [!answer]-
> > - The weight of rate 0.2 is $0.75 \times e^{-0.2} \times 0.2 = 0.12281$.
> > - The weight of rate 0.8 is $0.25 \times e^{-0.8} \times 0.8 = 0.08987$.
> > - The probability of rate 0.8 is $\frac{0.08987}{0.12281 + 0.08987} = 0.4225$.
> > - The expected number of claims next year is $0.5775(0.2) + 0.4225(0.8) = 0.4535$, against the portfolio mean of 0.35.

For a gamma mixing distribution with shape $\alpha$ and scale $\theta$, the posterior is gamma with shape $\alpha + n$ and scale $\theta/(1 + \theta t)$. The posterior mean is

> $$
> \begin{aligned}
> & E[\Lambda \mid N(t) = n] = \frac{\alpha + n}{1/\theta + t} \\
> & \text{for a gamma mixing distribution}
> \end{aligned}
> $$

The posterior mean is a [[Bayesian Credibility|credibility]] weighted average of the risk's observed rate $n/t$ and the prior mean $\alpha\theta$:

> $$
> \begin{aligned}
> & E[\Lambda \mid N(t) = n] = Z\,\frac{n}{t} + (1 - Z)\,\alpha\theta \\
> & \text{where } Z = \frac{t}{t + 1/\theta}
> \end{aligned}
> $$

- $Z = \frac{t}{t + 1/\theta}$ is the credibility factor, which increases with $t$.

> [!example]- What is the posterior mean of its claim rate? {Example}
> Annual claim rates are gamma distributed with $\alpha = 2$ and $\theta = 0.1$. An insured has 3 claims in 2 years.
>
> > [!answer]-
> > - The posterior mean is $\frac{2 + 3}{10 + 2} = \frac{5}{12} = 0.4167$.
> > - The credibility factor is $Z = \frac{2}{2 + 10} = \frac{1}{6}$.
> > - The observed rate is $3/2 = 1.5$ and the prior mean is $2 \times 0.1 = 0.2$.
> > - As a check, $\frac{1}{6}(1.5) + \frac{5}{6}(0.2) = 0.25 + 0.1667 = 0.4167$.
