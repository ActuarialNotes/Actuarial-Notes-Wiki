---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e7858be42dcc032b0c8e77a878f77947651116f05357a39ac2d5a7848b16016
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, v = 1/(1 + i) (p.1), read 2027-01-02, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Wikipedia, Actuarial notation, (1 + i) = (1 + i^(m)/m)^m = (1 − d^(m)/m)^−m, read 2027-01-02, sha256:200b6d2015455b3abfe793578de554cc779beae5ccf775f9dbdd1006b081232d — https://en.wikipedia.org/wiki/Actuarial_notation"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Effective Rate.md
---

![[Media/Figures/Effective_Rate.svg|340]]

The **Effective Rate** of interest for a period is the interest earned during the period divided by the amount at the start of the period, with interest paid once, at the end of the period. With amount function $A(t)$, the effective rate of interest in period $n$ is

> $$i_n = \frac{A(n) - A(n-1)}{A(n-1)}$$

- The $n$th period runs from time $n-1$ to time $n$.

$1 + i_n$ is the accumulation factor from time $n-1$ to time $n$. Under [[Compound Interest|compound interest]] $i_n$ is the same in every period and is written $i$. Under [[Simple Interest#Effective rate under simple interest|simple interest]] it falls from period to period.

> [!example]- A fund's amount function is $A(t) = 100 + 5t$. What is the effective rate of interest in year 5? {Example}
> - At the start of year 5 the fund is $A(4) = 120$, and at the end it is $A(5) = 125$.
> - The effective rate in year 5 is $(125 - 120)/120 = 4.167\%$.

## Equivalent effective rates for different periods

Two rates are equivalent when they give the same accumulated value over the same time. An effective rate $j$ per $\frac{1}{m}$ of a year and an annual effective rate $i$ are equivalent when

> $$(1+j)^m = 1+i$$

- $m$ is the number of periods in a year.

Rates that give the same accumulated value over one year give the same accumulated value over any length of time. So $i = (1+j)^m - 1$, and $j = (1+i)^{1/m} - 1$. An effective rate for a longer period is found by compounding: a monthly rate $j$ gives a quarterly rate of $(1+j)^3 - 1$. When payments are made more often than interest is quoted, or a bond's coupons are paid more often than its yield is converted, the rate is converted this way to the period of the payments.

> [!example]- The annual effective rate is 8%. What is the equivalent effective rate per month? {Example}
> - The monthly rate $j$ satisfies $(1+j)^{12} = 1.08$.
> - $j = 1.08^{1/12} - 1 = 0.6434\%$.

> [!example]- A bond's yield is 3% effective per half-year. What is the annual effective yield? {Example}
> - Two half-years make a year, so $1 + i = 1.03^2 = 1.0609$.
> - The annual effective yield is $6.09\%$.

## Effective rate from a nominal rate

A [[Nominal Interest Rate Convertible m-thly|nominal rate]] $i^{(m)}$ credits an effective rate of $i^{(m)}/m$ in each $\frac{1}{m}$ of a year. Compounding that rate over the year gives the annual effective rate:

> $$i = \left(1 + \frac{i^{(m)}}{m}\right)^m - 1$$

Over $k$ periods of $\frac{1}{m}$ of a year the effective rate is $\left(1 + i^{(m)}/m\right)^k - 1$. Annual effective rates compare rates quoted with different frequencies.

> [!example]- Which is higher: 7% convertible semiannually, or 6.9% convertible monthly? {Example}
> - 7% convertible semiannually is $1.035^2 - 1 = 7.12250\%$ effective.
> - 6.9% convertible monthly is $1.00575^{12} - 1 = 7.12245\%$ effective.
> - 7% convertible semiannually is higher, by $0.00005\%$.

## Effective rate from a discount factor

The [[Discount Factor|discount factor]] for a year is $v = 1/(1+i)$, so $i = 1/v - 1$. If $v_m$ is the discount factor for $\frac{1}{m}$ of a year, the annual effective rate satisfies

> $$
> \begin{aligned}
> & 1 + i = v_m^{-m} \\
> & \text{where } v_m \text{ is the factor for } \tfrac{1}{m} \text{ year}
> \end{aligned}
> $$

> [!example]- The discount factor for one month is 0.995. What is the annual effective rate? {Example}
> - $1 + i = 0.995^{-12} = 1.061996$.
> - The annual effective rate is $6.20\%$.
