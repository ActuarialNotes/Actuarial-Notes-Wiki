---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:21e575b7a54265f0e6def672d4aeca975bed57568fa07075543567a86ca29c2d
  sources:
    - "Loss Data Analytics, Ch. Modeling Loss Severity, likelihood for truncated data, before Example 3.5.7, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Truncation.md
---

![[Media/Figures/Truncation.svg|340]]

**Truncation** is the exclusion from the data of every value outside a range, so that an excluded value is not recorded at all. Data are left-truncated at $d$ when values at or below $d$ are not recorded, as when losses below a [[Deductible|deductible]] $d$ are not reported. A value recorded from data left-truncated at $d$ is drawn from the distribution of $X$ given $X > d$, so in [[Maximum Likelihood Estimation|maximum likelihood estimation]] it contributes the conditional density

> $$f(x \mid X > d) = \frac{f(x)}{S(d)}$$

- $f(x)$ is the density of the loss $X$, and $S(x) = 1 - F(x)$ is its survival function.
- $x > d$.

> [!example]- What is the maximum likelihood estimate of $\theta$? {Example}
> Losses are exponential with mean $\theta$, and only losses above a deductible of 1 are reported. The two reported losses are 2 and 3.
>
> > [!answer]-
> > - With $S(1) = e^{-1/\theta}$, each loss contributes $\frac{f(x)}{S(1)} = \frac{1}{\theta}e^{-(x - 1)/\theta}$.
> > - The likelihood is $L(\theta) = \theta^{-2}e^{-(1 + 2)/\theta} = \theta^{-2}e^{-3/\theta}$.
> > - Setting $l'(\theta) = -2/\theta + 3/\theta^2$ to 0 gives $\hat{\theta} = 3/2 = 1.5$.

## Exponential losses above a deductible

The exponential distribution is [[Exponential Distribution#Memorylessness|memoryless]], so given $X > d$, the excess $X - d$ is exponential with the same mean $\theta$. For $n$ losses $x_1, \ldots, x_n$ left-truncated at $d$, the maximum likelihood estimate of $\theta$ is therefore the mean of the excesses:

> $$\hat{\theta} = \frac{1}{n}\sum_{i=1}^{n} (x_i - d)$$

> [!example]- What is the maximum likelihood estimate of the mean loss? {Example}
> Losses are exponential, and a policy has an ordinary deductible of 500. Losses below the deductible are not reported. The payments on three reported losses are 1,000, 4,000 and 2,500.
>
> > [!answer]-
> > - Each payment is the excess $x_i - 500$ of a loss above the deductible.
> > - The estimate is the mean payment, $\hat{\theta} = 7{,}500/3 = 2{,}500$.
> > - The deductible does not change the distribution of the payment, so the ground-up mean loss is also estimated as 2,500.

## The mean of truncated data

The average of the losses recorded above a deductible $d$ estimates $E[X \mid X > d]$, not $E[X]$. It overstates the mean of all losses, because only the larger losses are seen. The mean payment when losses below the deductible are not reported is the [[Deductible#Expected payment per payment|expected payment per payment]], $E[X - d \mid X > d]$.

Data are right-truncated at $u$ when values above $u$ are not recorded. A recorded value then contributes $f(x)/F(u)$.

> [!trap] Confusing truncation with censoring
> A truncated value is not in the data at all, so the likelihood divides by $S(d)$ for every recorded value. A [[Censoring|censored]] value is in the data with only its range known, so it contributes $S(u)$ in place of a density. A loss below a deductible is truncated, and a loss paid at a policy limit is censored.
