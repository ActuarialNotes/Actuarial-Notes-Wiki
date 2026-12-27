---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:b3ae9f75bc7d5c4105cf2ecf95ebfa8eca70dcf202e2b38b9804245fc4c5dfe6
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.56-58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.69, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.84, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Actuarial Standards Board, ASOP No. 27, Selection of Economic Assumptions for Measuring Pension Obligations (2013), §3.1, p.10, sha256:ceff59c93c9a9f72fd1495e2e4517d14ec4957554c77ea1d48e79a733fe45f3a — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop027_172.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Discount Rate.md
---

![[Media/Figures/Discount_Rate.svg|340]]

A **Discount Rate**, or rate of discount, is a measure of interest paid at the start of a period: the amount of discount during the period divided by the amount at the end of the period. With [[Accumulation Function|accumulation function]] $a(t)$, the rate of discount in period $n$ is

> $$d_n = \frac{a(n) - a(n-1)}{a(n)}$$

- The $n$th period runs from time $n-1$ to time $n$.

A rate of interest divides the same amount of interest by the amount at the start of the period. When the rate of discount is the same in every period it is the [[Effective Discount Rate|effective discount rate]] $d = i/(1+i)$, where $i$ is the [[Effective Rate|effective rate of interest]]. A rate of discount paid $m$ times a year is the [[Nominal Discount Rate Convertible m-thly|nominal discount rate]] $d^{(m)}$.

> [!example]- A fund's accumulation function is $a(t) = 1 + t^2/25$. What is the rate of discount in year 3? {Example}
> - $a(3) = 1 + 9/25 = 1.36$ and $a(2) = 1 + 4/25 = 1.16$.
> - The discount earned in year 3 is $1.36 - 1.16 = 0.20$.
> - The rate of discount in year 3 is $0.20 / 1.36 = 14.71\%$.

## From a discount factor to a rate

The [[Discount Factor|discount factor]] $v = 1/(1+i)$ is 1 less the effective discount rate, $v = 1 - d$, and $v^n = (1+i)^{-n}$ discounts over $n$ years. A discount factor for one month is raised to the 12th power to give the annual discount factor, and then $i = 1/v - 1$ and $d = 1 - v$.

> $$v_{\text{annual}} = v_{\text{month}}^{12}$$

> [!example]- The discount factor for one month is 0.995. What are the annual discount factor, effective rate of interest and effective discount rate? {Example}
> - $v = 0.995^{12} = 0.941623$.
> - $i = 1/0.941623 - 1 = 6.200\%$.
> - $d = 1 - 0.941623 = 5.838\%$.

## Discount rate in valuation

In measuring pension obligations, "discount rate" also means the rate used to convert future expected payments into [[Present Value|present values]]. A future payment $C$ due in $t$ years at a discount rate $i$ in this sense has present value $C(1+i)^{-t}$, and a higher discount rate gives a lower present value.
