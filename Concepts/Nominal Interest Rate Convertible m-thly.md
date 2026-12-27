---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:41e4d9515817ff24d24733207e200a323f7a78e5e6a32cdddab4b00d22394c05
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.86-87, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §2 p.15, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §9 p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.78, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.86, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Nominal Interest Rate Convertible m-thly.md
---

![[Media/Figures/Nominal_Interest_Rate_Convertible_m-thly.svg|340]]

The **Nominal Interest Rate Convertible m-thly**, $i^{(m)}$, is the [[Nominal Interest Rate|nominal annual rate of interest]] payable $m$ times a year, at the effective rate $i^{(m)}/m$ for each $\frac{1}{m}$ of a year. It is equivalent to the annual [[Effective Rate|effective rate]] $i$ when both give the same accumulated value after one year:

> $$\left(1 + \frac{i^{(m)}}{m}\right)^m = 1 + i$$

Solving for $i^{(m)}$ gives

> $$i^{(m)} = m\left[(1+i)^{1/m} - 1\right]$$

Over $t$ years the accumulation factor is $\left(1 + i^{(m)}/m\right)^{mt} = (1+i)^t$, so a deposit $P$ accumulates to $P\left(1 + i^{(m)}/m\right)^{mn}$ after $n$ years. The discount factor over $t$ years is the reciprocal, $\left(1 + i^{(m)}/m\right)^{-mt}$.

> [!example]- The annual effective rate is 8%. What is the nominal rate convertible quarterly? {Example}
> - $i^{(4)} = 4\left(1.08^{1/4} - 1\right) = 4 \times 0.019427 = 7.771\%$.

> [!example]- What annual effective rate is equivalent to 12% convertible monthly? {Example}
> - The rate per month is $1\%$.
> - $i = 1.01^{12} - 1 = 12.683\%$.

## Converting between two nominal rates

Two nominal rates with different frequencies are equivalent when they give the same accumulated value in a year:

> $$\left(1 + \frac{i^{(m)}}{m}\right)^m = \left(1 + \frac{i^{(p)}}{p}\right)^p$$

- $p$ is the number of times a year the second rate is payable.

> [!example]- What nominal rate convertible quarterly is equivalent to 8% convertible semiannually? {Example}
> - The accumulation in a year is $1.04^2$, so $\left(1 + i^{(4)}/4\right)^4 = 1.04^2$.
> - $1 + i^{(4)}/4 = 1.04^{1/2} = 1.019804$.
> - $i^{(4)} = 4 \times 0.019804 = 7.922\%$.

## How $i^{(m)}$ changes with $m$

For a fixed effective rate $i > 0$, $i^{(m)}$ falls as $m$ rises, and it tends to the [[Force of Interest|force of interest]] $\delta = \ln(1+i)$ as $m$ grows without bound. At $i = 6\%$:

| $m$ | 1 | 2 | 4 | 12 | 365 | $m \to \infty$ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| $i^{(m)}$ | 6.000% | 5.913% | 5.870% | 5.841% | 5.827% | $\delta = 5.827\%$ |

A force of interest equivalent to $i^{(m)}$ is $\delta = m \ln\left(1 + i^{(m)}/m\right)$.

## Interest credited only on conversion dates

When interest is credited only at the end of each $\frac{1}{m}$ of a year, the balance stays level between credit dates and jumps on each one. A target that $\left(1 + i^{(m)}/m\right)^{mt}$ first reaches at a time $t$ between credit dates is reached in the account on the first credit date on or after $t$.
