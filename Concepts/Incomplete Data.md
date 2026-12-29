---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:b548e709543656d90a20ddc8542ff19a1edcc760e0496de444568df5f396b10d
  sources:
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.4 §4.3.1.1 (grouped likelihood, Example 4.3.1), §4.3.1.4 (right-censored and left-truncated likelihood Π f/(1 - F(C_L)) × Π (1 - F(C_U))/(1 - F(C_L)); exponential special case: sum of min(x, C_U) - C_L over the number of uncensored observations), sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.3 §3.5.2.1-3.5.2.3 and Example 3.5.7 (deductible and limit combined), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "CAS Exam MAS-I Content Outline 2026, Domain B tasks 8-9 (MLE accounting for censoring and truncation; missing data values), PDF p.4; Tse §§10.1, 10.2, 12.1, 12.3 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Incomplete Data.md
---

**Incomplete Data** is data in which some values are not observed exactly or not recorded at all. In insurance, a [[Deductible|deductible]] causes [[Truncation|truncation]], because losses below it are not reported, and a [[Policy Limit|policy limit]] causes [[Censoring|censoring]], because a loss above it is recorded only as exceeding the limit. In [[Maximum Likelihood Estimation|maximum likelihood estimation]] with data left-truncated at $d$ and right-censored at $u$, the likelihood is

> $$L(\theta) = \prod_{\text{exact } x_i} \frac{f(x_i)}{S(d)} \times \prod_{\text{censored}} \frac{S(u)}{S(d)}$$

- $f(x)$ is the density and $S(x) = 1 - F(x)$ the survival function of the ground-up loss $X$.
- The first product runs over the losses observed exactly, and the second over the losses censored at $u$.
- With no deductible, $S(d) = S(0) = 1$.

> [!example]- What is the maximum likelihood estimate of $\theta$? {Example}
> A policy has a deductible of 500 and pays losses up to 5,000. Ground-up losses are exponential with mean $\theta$. The reported losses are 1,000, 2,000 and 3,500, and two more losses are at least 5,000.
>
> > [!answer]-
> > - Each exact loss contributes $f(x)/S(500) = \frac{1}{\theta}e^{-(x - 500)/\theta}$.
> > - Each censored loss contributes $S(5{,}000)/S(500) = e^{-4{,}500/\theta}$.
> > - The amounts above 500 are 500, 1,500, 3,000, 4,500 and 4,500, which sum to 14,000.
> > - The likelihood is $L(\theta) = \theta^{-3}e^{-14{,}000/\theta}$, so $l(\theta) = -3\ln\theta - 14{,}000/\theta$.
> > - Setting $l'(\theta) = -3/\theta + 14{,}000/\theta^2$ to 0 gives $\hat{\theta} = 14{,}000/3 = 4{,}666.67$.

## Exponential losses with a deductible and a limit

For exponential losses, the maximum likelihood estimate of the mean with any mix of truncation and right censoring is

> $$\hat{\theta} = \frac{\sum_{\text{all } i} (x_i - d_i)}{\text{number of exact observations}}$$

- $x_i$ is the recorded loss, which for a censored loss is the censoring point.
- $d_i$ is the truncation point of loss $i$, and $d_i = 0$ when there is no deductible.

When the data are payments, each payment is already $x_i - d_i$, so the numerator is the sum of all payments.

> [!example]- What is the maximum likelihood estimate of the mean loss? {Example}
> A policy has a deductible of 1,000 and a maximum payment of 9,000. Losses below the deductible are not reported. The payments are 2,000, 5,000, 9,000 and 9,000. Losses are exponential.
>
> > [!answer]-
> > - The payments of 9,000 are at the maximum, so those two losses are right-censored.
> > - The payments sum to 25,000, the censored ones included.
> > - Two payments are exact, so $\hat{\theta} = 25{,}000/2 = 12{,}500$.

## Grouped data

[[Grouped Data|Grouped data]] record only the number of losses in each interval. Each loss in an interval $(c_{j-1}, c_j]$ contributes the probability of that interval, so the likelihood is

> $$L(\theta) = \prod_j \left[F(c_j) - F(c_{j-1})\right]^{n_j}$$

- $n_j$ is the number of losses in interval $j$.

> [!example]- What is the maximum likelihood estimate of $\theta$? {Example}
> Of 100 claims, 60 are below 1,000, 30 are between 1,000 and 3,000, and 10 exceed 3,000. Claim sizes are exponential with mean $\theta$.
>
> > [!answer]-
> > - Write $p = e^{-1{,}000/\theta}$, so that $S(1{,}000) = p$ and $S(3{,}000) = p^3$.
> > - The intervals have probabilities $1 - p$, $p - p^3$ and $p^3$.
> > - The likelihood is $(1 - p)^{60}(p - p^3)^{30}(p^3)^{10}$, which simplifies to $p^{60}(1 - p)^{90}(1 + p)^{30}$.
> > - Setting the derivative of its logarithm with respect to $p$ to 0 gives $3p^2 + p - 1 = 0$, so $p = (\sqrt{13} - 1)/6 = 0.43426$.
> > - The estimate is $\hat{\theta} = -1{,}000/\ln 0.43426 = 1{,}198.9$.
