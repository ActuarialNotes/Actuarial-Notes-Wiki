---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f6707aa38696ec27b267ad2ab014e31f0769a20ca5b66bdc10db849f0e406781
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.68-69, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.84-87, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.86, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.87, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Wikipedia, Actuarial notation, i > i^(2) > i^(3) > ⋯ > δ > ⋯ > d^(3) > d^(2) > d, read 2027-01-02, sha256:200b6d2015455b3abfe793578de554cc779beae5ccf775f9dbdd1006b081232d — https://en.wikipedia.org/wiki/Actuarial_notation"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Nominal Discount Rate Convertible m-thly.md
---

![[Media/Figures/Nominal_Discount_Rate_Convertible_m-thly.svg|340]]

The **Nominal Discount Rate Convertible m-thly**, $d^{(m)}$, is the annual rate of discount payable $m$ times a year, at the [[Effective Discount Rate|effective discount rate]] $d^{(m)}/m$ for each $\frac{1}{m}$ of a year, paid at the start of each one. It is equivalent to the annual effective discount rate $d$ when both give the same present value of 1 due in one year:

> $$\left(1 - \frac{d^{(m)}}{m}\right)^m = 1 - d = v$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]], and $i$ is the annual [[Effective Rate|effective rate of interest]].

Solving for $d^{(m)}$ gives

> $$d^{(m)} = m\left[1 - v^{1/m}\right] = m\left[1 - (1+i)^{-1/m}\right]$$

Over $t$ years the accumulation function is $a(t) = \left(1 - d^{(m)}/m\right)^{-mt}$, and an annual effective rate $i$ equivalent to $d^{(m)}$ satisfies $1 + i = \left(1 - d^{(m)}/m\right)^{-m}$.

> [!example]- The annual effective rate of interest is 6%. What is $d^{(12)}$? {Example}
> - $v^{1/12} = 1.06^{-1/12} = 0.995156$.
> - $d^{(12)} = 12(1 - 0.995156) = 5.813\%$.

> [!example]- At 6% a year payable in advance and convertible semiannually, what is the present value of $\$1{,}000$ due in 6 years? {Example}
> - The discount rate per half-year is $3\%$, and 6 years is 12 half-years.
> - The present value is $1{,}000 \times 0.97^{12} = 693.84$.

## Nominal discount rate and nominal interest rate

A nominal discount rate and a [[Nominal Interest Rate Convertible m-thly|nominal interest rate]] are equivalent when they give the same accumulation in a year:

> $$\left(1 + \frac{i^{(m)}}{m}\right)^m = \left(1 - \frac{d^{(p)}}{p}\right)^{-p}$$

The same idea finds a nominal rate equivalent to a [[Force of Interest|force of interest]]: set its accumulation factor over the interval equal to the one the force of interest gives. When $m = p$, the rates per period satisfy $\frac{i^{(m)}}{m} - \frac{d^{(m)}}{m} = \frac{i^{(m)}}{m} \cdot \frac{d^{(m)}}{m}$.

> [!example]- What nominal discount rate convertible semiannually is equivalent to 12% convertible monthly? {Example}
> - $\left(1 - d^{(2)}/2\right)^{-2} = 1.01^{12}$.
> - $1 - d^{(2)}/2 = 1.01^{-6} = 0.942045$.
> - $d^{(2)} = 2(1 - 0.942045) = 11.591\%$.

## Order of the rates

For an effective rate $i > 0$ and $m > 1$, the measures are ordered

> $$
> \begin{aligned}
> & d < d^{(m)} < \delta < i^{(m)} < i \\
> & \text{for } i > 0 \text{ and } m > 1
> \end{aligned}
> $$

As $m$ grows without bound, $d^{(m)}$ rises to the force of interest $\delta$. At $i = 6\%$: $d = 5.660\%$, $d^{(12)} = 5.813\%$, $\delta = 5.827\%$, $i^{(12)} = 5.841\%$.
