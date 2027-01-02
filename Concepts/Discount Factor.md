---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a890bc52e0608e27a5971029cc3922538771079b73abd15f48be6268e3aa95ae
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §8, PDF p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10, PDF p.79, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, v = 1/(1 + i); a constant force of interest is δ (p.1), read 2027-01-02, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Wikipedia, Actuarial notation, (1 + i) = e^δ, read 2027-01-02, sha256:200b6d2015455b3abfe793578de554cc779beae5ccf775f9dbdd1006b081232d — https://en.wikipedia.org/wiki/Actuarial_notation"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Discount Factor.md
---

![[Media/Figures/Discount_Factor.svg|340]]

The **Discount Factor** $v$ is the [[Present Value|present value]] of 1 payable one period from now. At an [[Effective Rate|effective rate of interest]] $i$ per period, it is

> $$v = \frac{1}{1+i}$$

It discounts a value at the end of a period to its value at the start, so $(1+i)v = 1$, and $(1+i)^k v^k = 1$ for any $k$. In terms of the [[Effective Discount Rate|effective discount rate]] $d$, $v = 1 - d$.

## Discounting over several periods

The present value of 1 payable in $t$ periods is $v^t$, and the present value of a payment $C$ due at time $t$ is

> $$C\,v^t = C\,(1+i)^{-t}$$

- $t$ may be fractional.

The present value of a stream of payments is the sum of each payment times $v^t$ for its own time $t$. $v^{-n} = (1+i)^n$ is the accumulation factor over $n$ periods. The price of a zero-coupon bond paying 1 at time $t$ is $v^t$ at a constant rate $i$. In life contingencies, a benefit paid at the end of year $k$ is discounted by $v^k$ in the same way.

The present value $C\,v^t$ falls as $i$ rises. Its derivative with respect to $i$ is $-t\,C\,v^{t+1}$.

> [!example]- At 4% a year, what is the present value of $\$10{,}000$ due in 5 years? {Example}
> - $v^5 = 1.04^{-5} = 0.821927$.
> - The present value is $10{,}000 \times 0.821927 = 8{,}219.27$.

## Finding the rate or the time from a discount factor

A discount factor gives back the rate: $i = 1/v - 1$. A discount factor $v$ for one period gives $v^n$ for a period $n$ times as long, so a monthly discount factor raised to the 12th power is the annual discount factor.

If $c = v^n$ is the discount factor for $n$ periods, the rate per period is

> $$
> \begin{aligned}
> & i = c^{-1/n} - 1 \\
> & \text{where } c = v^n
> \end{aligned}
> $$

and the time is

> $$n = \frac{\ln c}{\ln v} = -\frac{\ln c}{\ln(1+i)}$$

> [!example]- At 6% a year, how long until the present value of a payment is half of it? {Example}
> - The time $n$ satisfies $v^n = 0.5$.
> - $n = -\ln 0.5 / \ln 1.06 = 11.90$ years.

> [!example]- The discount factor for 10 years is $v^{10} = 0.6$. What is the annual effective rate? {Example}
> - $1 + i = 0.6^{-1/10} = 1.052410$.
> - The annual effective rate is $5.24\%$.

## Discount factor under a force of interest

Under a constant [[Force of Interest|force of interest]] $\delta$, the accumulation factor over one year is $e^{\delta}$, so the annual discount factor is

> $$v = e^{-\delta} \quad \text{for constant } \delta$$

Then $v^n = e^{-\delta n}$. More generally the present value at time 0 of 1 due at time $t$ is $1/a(t)$, where $a(t)$ is the [[Accumulation Function|accumulation function]].

> [!example]- Under a constant force of interest of 5%, what is the discount factor for 3 years? {Example}
> - The annual discount factor is $e^{-0.05} = 0.951229$.
> - The discount factor for 3 years is $e^{-0.15} = 0.860708$.
