---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:bdc526bd6abd2cc1807e6316e85a7933bea01e7156675af8e649197957251d47
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.42, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Compound Interest.md
---

![[Media/Figures/Compound_Interest.svg|340]]

**Compound Interest** is interest that is added to the [[Principal|principal]] at the end of each period and earns interest itself in the periods after. Under compound interest at an [[Effective Rate|effective rate]] $i$ per period, an investment $P$ accumulates after $n$ periods to

> $$A(n) = P(1+i)^n$$

- $(1+i)^n$ is the accumulation factor for $n$ periods.
- $n$ may be fractional: an investment of 1 accumulates to $(1+i)^t$ after $t$ years.

The [[Accumulation Function|accumulation function]] is $a(t) = (1+i)^t$. The effective rate of interest is $i$ in every period.

> [!example]- $\$1{,}000$ is invested for 3 years at 6% a year. What is it worth under compound interest, and under simple interest? {Example}
> - Under compound interest it is worth $1{,}000 \times 1.06^3 = 1{,}191.02$.
> - Under [[Simple Interest|simple interest]] it is worth $1{,}000(1 + 0.06 \times 3) = 1{,}180.00$.
> - Compound interest gives $11.02$ more, the interest earned on interest.

## Interest earned under compound interest

The interest earned on $P$ over $n$ periods is the accumulated value less the principal:

> $$P\left[(1+i)^n - 1\right]$$

On a loan repaid by one payment at time $n$, this is the interest paid. The interest credited in period $n$ alone is the growth over that period:

> $$P\left[(1+i)^n - (1+i)^{n-1}\right] = P\,i\,(1+i)^{n-1}$$

> [!example]- $\$1{,}000$ is deposited at 5% compound interest. How much interest is credited in year 4? {Example}
> - At the start of year 4 the balance is $1{,}000 \times 1.05^3 = 1{,}157.63$.
> - The interest credited in year 4 is $0.05 \times 1{,}157.63 = 57.88$.

## Discounting under compound interest

Running the accumulation backwards discounts a payment. The [[Present Value|present value]] of $Y$ due in $n$ periods is

> $$\text{PV} = \frac{Y}{(1+i)^n} = Y\,v^n$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]], so $v^n = (1+i)^{-n}$.

> [!example]- At 5% a year, what is the present value of $\$3{,}000$ due in 4 years? {Example}
> - $v^4 = 1.05^{-4} = 0.822702$.
> - The present value is $3{,}000 \times 0.822702 = 2{,}468.11$.

## Moving a payment between two dates

An investment of 1 made at time $m$ grows at effective rate $i$ by time $n$ to

> $$(1+i)^{n-m}$$

A rate that changes partway gives a [[Accumulation Function#Accumulation when the rate changes|product of accumulation factors]], one for each stretch at its own rate. A penalty that lowers the rate to $j$ on early withdrawal, for the whole time the money was held, gives an accumulation factor of $(1+j)^t$ in place of $(1+i)^t$.

> [!example]- What is this deposit worth when withdrawn at time 3? {Example}
> A deposit of $\$1{,}000$ earns 6% a year, but a withdrawal before 5 years earns only 4% for the whole time the money was held.
>
> > [!answer]-
> > - The withdrawal is early, so the deposit earns 4% for all 3 years.
> > - It is worth $1{,}000 \times 1.04^3 = 1{,}124.86$.
