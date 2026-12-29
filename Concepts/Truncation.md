---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:04e6f61eddea9b3be1b69428ed2213d426f83d752388f80f7ca6b1d4befcbb74
  sources:
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.4 §4.3.1.3 (left truncation at a deductible, right truncation; truncated values are missing, censored ones recorded in limited form), §4.3.1.4 (contributions f(x)/(1 - F(C_L)) and f(x)/F(C_U); exponential special case), sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.3 §3.5.2.3 (losses at or below the deductible are not recorded; L = Π f(x_i)/S(d)), §3.4.1 (Y^P = X - d given X > d; exponential excess keeps its mean), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "CAS Exam MAS-I Content Outline 2026, Domain B tasks 8-9 (MLE accounting for censoring and truncation; missing data values), PDF p.4; Tse §§10.1, 10.2, 12.1, 12.3 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Truncation.md
---

![[Media/Figures/Truncation.svg|340]]

**Truncation** is the exclusion from the data of every value outside a range, so that an excluded value is not recorded at all. Data are left-truncated at $d$ when values at or below $d$ are not recorded, as when losses below a [[Deductible|deductible]] $d$ are not reported. A value recorded from data left-truncated at $d$ is drawn from the distribution of $X$ given $X > d$, so in [[Maximum Likelihood Estimation|maximum likelihood estimation]] it contributes the conditional density

> $$\frac{f(x)}{S(d)}$$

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
