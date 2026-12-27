---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:94cd9467a5a48810ef9184decf3f50c7cf34957658266af666d56c764d42ca75
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.56-58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.381, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.56, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Effective Discount Rate.md
---

![[Media/Figures/Effective_Discount_Rate.svg|340]]

The **Effective Discount Rate** $d$ for a period is the amount of discount during the period divided by the amount at the end of the period, with interest paid once, at the start of the period. On a loan of 1 repayable at the end of the period, the borrower pays $d$ at the start and has the use of $1 - d$.

The effective discount rate equivalent to an [[Effective Rate|effective rate of interest]] $i$ is

> $$d = \frac{i}{1+i}$$

> $$d = iv = 1 - v$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].

Solving for $i$ gives

> $$i = \frac{d}{1-d}$$

Also $i - d = id$, and $1/d = (1+i)/i$. The amount at the start of a period is the amount at the end less the interest earned in the period. The effective rate of interest is a share of the amount at the start of the period. The effective discount rate is a share of the amount at the end, so $d < i$ whenever $i > 0$.

> [!example]- What does the borrower receive, and what effective rate of interest does the borrower pay? {Example}
> A lender makes a one-year loan of $\$5{,}000$, repayable at the end of the year, at an effective discount rate of 6%.
>
> > [!answer]-
> > - The discount is $0.06 \times 5{,}000 = 300$, taken at the start, so the borrower receives $4{,}700$.
> > - The interest of $300$ is earned on the $4{,}700$ lent, so $i = 300 / 4{,}700 = 6.383\%$.
> > - The same rate follows from $i = 0.06/0.94 = 6.383\%$.

> [!example]- The effective rate of interest is 8%. What is the effective discount rate? {Example}
> - $d = 0.08 / 1.08 = 7.407\%$.
> - As a check, $i - d = 0.08 - 0.07407 = 0.00593$, which equals $id = 0.08 \times 0.07407$.

## Compound discount

At an effective discount rate $d$ per period, the present value of 1 due in $t$ periods is

> $$v^t = (1-d)^t$$

The accumulation factor over $t$ periods is its reciprocal, $(1-d)^{-t}$. Effective discount rates for different periods convert the same way as effective rates of interest: $1 - d$ for the longer period is $1 - d$ for the shorter period raised to the number of shorter periods in it.

> [!example]- At an effective discount rate of 5% a year, what is the present value of $\$1{,}000$ due in 3 years? {Example}
> - $(1 - 0.05)^3 = 0.857375$.
> - The present value is $1{,}000 \times 0.857375 = 857.38$.

## Discount for early payment

A seller who allows a discount of $d$ on a price for early payment takes $(1-d)$ times the price at the earlier date in place of the full price later. Paying early is then an investment of the discounted amount that grows to the full price at the later date. A time in days is converted to years by dividing by 365.

> [!example]- What annual effective rate does paying this bill on day 10 earn? {Example}
> A bill of $\$1{,}000$ is due in 30 days, with 2% off if it is paid within 10 days.
>
> > [!answer]-
> > - Paying on day 10 costs $980$ in place of $1{,}000$ twenty days later.
> > - Twenty days is $20/365$ of a year, so $980(1+i)^{20/365} = 1{,}000$.
> > - $i = (1{,}000/980)^{365/20} - 1 = 44.59\%$.

> [!trap] Reading $d$ as a share of the starting amount
> The discount rate is a share of the amount at the end of the period. A loan at $d = 6\%$ costs the borrower an effective rate of interest of 6.383%.
