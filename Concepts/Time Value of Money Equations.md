---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:16914d758503d46b243c3a4a2d39587dd2bef523063c442f1195e9630868595d
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.51, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.93, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.100, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.101, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.102, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.117, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.100, 116, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Exam FM syllabus, December 2026, pp.2-3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Time Value of Money Equations.md
---

![[Media/Figures/Time_Value_of_Money_Equations.svg|340]]

**Time Value of Money Equations** relate an amount at one time to its value at another time through the [[Interest Rate|interest]] earned between them. They link four quantities: a [[Present Value|present value]], a [[Future Value|future value]], an interest rate and a [[Number of Periods|number of periods]]. Given any three, the equation gives the fourth.

Under [[Compound Interest|compound interest]] at an [[Effective Rate|effective rate]] $i$ per period, a present value and the future value $n$ periods later are related by

> $$\text{FV} = \text{PV}\,(1+i)^n$$

Solved for each of the other three quantities, it gives

> $$\text{PV} = \text{FV}\,v^n$$

> $$i = \left(\frac{\text{FV}}{\text{PV}}\right)^{1/n} - 1$$

> $$n = \frac{\ln(\text{FV}/\text{PV})}{\ln(1+i)}$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].

A value at one time is moved $k$ periods later by multiplying it by $(1+i)^k$, and $k$ periods earlier by multiplying it by $v^k$. Values are compared or subtracted only once they are at the same time.

> [!example]- $\$5{,}000$ grows to $\$7{,}000$ in 6 years. What effective annual rate does it earn? {Example}
> - The growth factor is $7{,}000 / 5{,}000 = 1.4$.
> - The rate is $i = 1.4^{1/6} - 1 = 5.77\%$.

## Simple interest

Under [[Simple Interest|simple interest]] at rate $i$, interest is earned on the original amount only, and the future value after time $t$ is

> $$\text{FV} = \text{PV}\,(1 + it)$$

Solving gives $i = (\text{FV}/\text{PV} - 1)/t$ and $t = (\text{FV}/\text{PV} - 1)/i$.

> [!example]- At what simple interest rate does $\$5{,}000$ grow to $\$7{,}000$ in 6 years? {Example}
> - The interest earned is $7{,}000 - 5{,}000 = 2{,}000$, which is $0.4$ of the amount invested.
> - The rate is $i = 0.4 / 6 = 6.67\%$ a year.

## Under a force of interest

When interest is given by a [[Force of Interest|force of interest]] $\delta_t$, the value at time $t_2$ of an amount invested at time $t_1$ is

> $$\text{FV} = \text{PV}\,\frac{a(t_2)}{a(t_1)} = \text{PV}\,\exp\!\left(\int_{t_1}^{t_2} \delta_t\,dt\right)$$

- $a(t)$ is the [[Accumulation Function|accumulation function]].

Under a constant force $\delta$, the factor for $t$ years is $e^{\delta t}$, and the present value of an amount due at time $t$ is the amount times $e^{-\delta t}$. A [[Variable Force of Interest|varying force of interest]] is integrated over the time the amount is invested.

> [!example]- Under the force of interest $\delta_t = 0.01t$, what is the value at time 4 of $\$1{,}000$ invested at time 2? {Example}
> - The integral is $\int_2^4 0.01t\,dt = 0.005(4^2 - 2^2) = 0.06$.
> - The value at time 4 is $1{,}000\,e^{0.06} = 1{,}061.84$.

## Valuing a series of payments

A series of payments is valued by moving each payment to the same date and adding. Level payments discounted at a constant rate form a [[Geometric Progression|geometric progression]], which sums in closed form.

> [!example]- At a constant force of interest $\delta = 0.05$, what is the present value of $\$100$ paid at the end of each month for 12 months? {Example}
> - The payment at the end of month $k$ is discounted by $e^{-0.05k/12}$.
> - The present value is $100\sum_{k=1}^{12} e^{-0.05k/12}$, a geometric series with ratio $e^{-0.05/12}$.
> - Summing it gives $1{,}168.06$.
