---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:f8683b0fac60c90231da62715d8fa578c2dcc4a122bb89e7df2cb3c643730cd3
  sources:
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.4 §4.3.1.2 (right-censored value min(X, C_U); left-censored max(X, C_L)), §4.3.1.1 (grouped data are interval-censored), §4.3.1.4 (contribution table: exact f(x), right 1 - F, left F(C_L), interval F(C_U) - F(C_L); exponential special case), sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Frees et al. (eds.), Loss Data Analytics (open textbook), Ch.3 §3.5.2.2 (a loss at or above the policy limit is recorded at the limit; L = Π f(x_i) × S(u)^m), sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "CAS Exam MAS-I Content Outline 2026, Domain B tasks 8-9 (MLE accounting for censoring and truncation; missing data values), PDF p.4; Tse §§10.1, 10.2, 12.1, 12.3 assigned, PDF p.6, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Censoring.md
---

![[Media/Figures/Censoring.svg|340]]

**Censoring** is the recording of an observation as lying in a range rather than at its exact value. An observation is right-censored at $u$ when it is known only to exceed $u$, as when a loss above a [[Policy Limit|policy limit]] $u$ is paid at the limit. In [[Maximum Likelihood Estimation|maximum likelihood estimation]], an observation right-censored at $u$ contributes to the likelihood the probability

> $$S(u) = P(X > u)$$

- $S(x)$ is the survival function of the loss $X$.

An exact observation $x$ contributes its density $f(x)$. The likelihood is the product of the densities of the exact observations and the survival probabilities of the censored ones.

> [!example]- What is the maximum likelihood estimate of $\theta$? {Example}
> Losses are exponential with mean $\theta$. Two losses are observed exactly, at 2 and 3, and a third is known only to exceed 4.
>
> > [!answer]-
> > - The exact losses contribute $f(2) = \frac{1}{\theta}e^{-2/\theta}$ and $f(3) = \frac{1}{\theta}e^{-3/\theta}$.
> > - The censored loss contributes $S(4) = e^{-4/\theta}$.
> > - The likelihood is $L(\theta) = \theta^{-2}e^{-9/\theta}$, so $l(\theta) = -2\ln\theta - 9/\theta$.
> > - Setting $l'(\theta) = -2/\theta + 9/\theta^2$ to 0 gives $\hat{\theta} = 9/2 = 4.5$.

## Exponential losses with a policy limit

For exponential losses with mean $\theta$, $n$ losses observed exactly and $s$ losses right-censored at $u$, the maximum likelihood estimate is

> $$\hat{\theta} = \frac{\sum_{i=1}^{n} x_i + s\,u}{n}$$

- $x_1, \ldots, x_n$ are the exact observations.

The numerator is the sum of all recorded values, censored ones included, and the denominator counts only the exact observations.

> [!example]- What is the maximum likelihood estimate of the mean loss? {Example}
> Losses are exponential, and a policy pays at most 10,000. The payments are 1,000, 3,000, 6,000, 10,000 and 10,000.
>
> > [!answer]-
> > - The three payments below 10,000 are exact, so $n = 3$.
> > - The two payments of 10,000 are right-censored at $u = 10{,}000$, so $s = 2$.
> > - The exact payments sum to 10,000 and the censored payments to 20,000, a total of 30,000.
> > - The estimate is $\hat{\theta} = 30{,}000/3 = 10{,}000$.

## Left censoring and interval censoring

An observation is left-censored at $u$ when it is known only to be at most $u$, and it contributes $F(u)$. An observation known only to lie in the interval $(a, b]$ is interval-censored, and it contributes $F(b) - F(a)$. [[Grouped Data|Grouped data]] are interval-censored.

> [!trap] Treating a payment at the limit as an exact loss
> A loss paid at the policy limit is at least the limit. Counting it as an exact value understates the mean. In the example above, dividing the 30,000 by all 5 payments gives 6,000 instead of 10,000.
