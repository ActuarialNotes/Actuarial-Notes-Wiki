---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:6a00e3aa77bf6e0407c258466f4d00969b032a380c9cb3203f262995de0be3b3
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-144, 157, 176, 184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §19 Solving for the Unknown Number of Payments, PDF p.184-186, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, Basics of Annuity Theory, §15-16, PDF p.143-145, 157, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Term of Annuity.md
---

![[Media/Figures/Term_of_Annuity.svg|340]]

The **Term of Annuity** is the fixed period of time over which an annuity's payments are made, measured in [[Payment Period|payment periods]]. An annuity of $n$ payments, one per period, has a term of $n$ periods, and $n$ is the $n$ in $a_{\overline{n}|}$.

The term of an [[Annuity Immediate|annuity-immediate]] runs from one period before the first payment to the last payment. The term of an [[Annuity Due|annuity-due]] runs from the first payment to one period after the last. With $m$ payments a year for $T$ years, the term is $mT$ payment periods, so a 30-year mortgage paid monthly has a term of 360 months. With payments at the end of each month, the $k$th payment falls $k$ months after the start of the term. A [[Perpetuity|perpetuity]] is an annuity with an infinite term.

> [!example]- Deposits are made at the start of each month for 18 years. How many deposits are there, and when is the last one? {Example}
> - There are $12 \times 18 = 216$ monthly deposits, an annuity-due of 216 periods.
> - The first deposit is at time 0, so the last is at month 215, one month before the end of the term.

## Solving for the number of payments

Given the present value, a level payment $P$ at the end of each period and the effective rate $i$ per period, setting $\text{PV} = P\,a_{\overline{n}|}$ gives $(1+i)^{-n} = 1 - i\,\text{PV}/P$, so the number of payments is

> $$n = \frac{-\ln\left(1 - i\,\text{PV}/P\right)}{\ln(1+i)}$$

Any equation that gives $v^n$, with $v = \frac{1}{1+i}$, is solved the same way, $n = \ln(v^n)/\ln v$. For payments at the start of each period, $\text{PV} = P\,\ddot{a}_{\overline{n}|}$, and the [[Effective Discount Rate|effective rate of discount]] $d$ replaces $i$ inside the logarithm.

> [!example]- How many payments of $\$1{,}500$ at the end of each year repay a $\$10{,}000$ loan at 6%? {Example}
> - $1 - i\,\text{PV}/P = 1 - 0.06 \times 10{,}000/1{,}500 = 0.6$.
> - $n = -\ln 0.6/\ln 1.06 = 0.510826/0.058269 = 8.77$.
> - The loan needs 8 payments of $\$1{,}500$ and one smaller payment.

## Solving from an accumulated value

Given an accumulated value $\text{AV}$ at the last payment, setting $\text{AV} = P\,s_{\overline{n}|}$ gives $(1+i)^n = 1 + i\,\text{AV}/P$, so

> $$n = \frac{\ln\left(1 + i\,\text{AV}/P\right)}{\ln(1+i)}$$

When a fund must reach at least $\text{AV}$, $n$ is rounded up to the next whole number of deposits.

> [!example]- At 0.5% a month, how many monthly deposits of $\$200$ at the end of each month are needed to reach $\$10{,}000$? {Example}
> - $1 + i\,\text{AV}/P = 1 + 0.005 \times 10{,}000/200 = 1.25$.
> - $n = \ln 1.25/\ln 1.005 = 44.74$.
> - 45 deposits are needed for the fund to reach $\$10{,}000$.

## When $n$ is not a whole number

When the solved $n$ is not a whole number, $\lfloor n \rfloor$ regular payments are made plus one smaller payment, which is

1. a [[Balloon Payment|balloon payment]] when it is added to the last regular payment, at time $\lfloor n \rfloor$, or
2. a [[Drop Payment|drop payment]] when it is made one period after the last regular payment, at time $\lfloor n \rfloor + 1$.

The smaller payment comes from the [[Equation of Value|equation of value]]: the present value equals the value of the $\lfloor n \rfloor$ regular payments plus the smaller payment discounted from its own time. Equivalently, the balance left just after the last regular payment is accumulated to the time of the smaller payment. For a drop payment $X$ after payments at the end of each period, this is

> $$X = \left(\text{PV}\,(1+i)^{\lfloor n \rfloor} - P\,s_{\overline{\lfloor n \rfloor}|}\right)(1+i)$$

- $s_{\overline{\lfloor n \rfloor}|}$ is the accumulated value of an annuity-immediate of 1 for $\lfloor n \rfloor$ periods.

For an annuity-due, the smaller payment at the start of the period after $\lfloor n \rfloor$ full payments falls at time $\lfloor n \rfloor$ and is discounted by $v^{\lfloor n \rfloor}$.

> [!example]- A $\$10{,}000$ loan at 6% is repaid by $\$1{,}500$ at the end of each year for as long as needed. What is the drop payment, and what would the balloon payment be? {Example}
> - $n = 8.77$, so 8 regular payments are made.
> - The balance just after the 8th payment is $10{,}000(1.06)^8 - 1{,}500\,s_{\overline{8}|} = 15{,}938.48 - 1{,}500 \times 9.897468 = 1{,}092.28$.
> - The drop payment at time 9 is $1{,}092.28 \times 1.06 = 1{,}157.82$.
> - The balloon payment adds $1{,}092.28$ to the 8th payment, making it $2{,}592.28$.

> [!trap] Rounding $n$ to the nearest whole number
> The count of regular payments is the whole part of $n$, plus one smaller payment. For $n = 8.77$, the loan is repaid by 8 payments of $\$1{,}500$ and a drop payment of $\$1{,}157.82$, not by 9 payments of $\$1{,}500$.
