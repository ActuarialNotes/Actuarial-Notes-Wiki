---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:91d0c3686c0f1f6e1a14b297f60868033192bb990a3854ed46d6bb9eb325bcee
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.12, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.28, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.30, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.42, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.381, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Simple Interest.md
---

![[Media/Figures/Simple_Interest.svg|340]]

**Simple Interest** is interest earned on the original [[Principal|principal]] only, at the same amount in every period. Interest already earned does not itself earn interest. Under simple interest at rate $i$ per year, an investment $P$ accumulates after $t$ years to

> $$A(t) = P(1 + it)$$

- The [[Accumulation Function|accumulation function]] is $a(t) = 1 + it$, a straight line in $t$.
- $t$ is in years, so a time quoted in months is divided by 12.
- $t$ is measured from the moment each cash flow occurs, so a deposit made at time $s$ is worth $1 + i(t - s)$ per unit at time $t$. This is the SOA's rule for Exam FM.

The interest earned in each year is $Pi$. The principal stays unchanged and is returned at the end of the term.

> [!example]- $\$2{,}000$ is invested at 8% simple interest. What is it worth after 9 months? {Example}
> - 9 months is $t = 9/12 = 0.75$ years.
> - The accumulated value is $2{,}000(1 + 0.08 \times 0.75) = 2{,}000 \times 1.06 = 2{,}120$.

## Present value under simple interest

The [[Present Value|present value]] of an amount $Y$ due in $n$ years at simple interest rate $i$ is the amount that accumulates to $Y$ by then:

> $$\text{PV} = \frac{Y}{1 + ni}$$

> [!example]- At 6% simple interest, what is the present value of $\$1{,}000$ due in 2 years? {Example}
> - The accumulation factor for 2 years is $1 + 2 \times 0.06 = 1.12$.
> - The present value is $1{,}000 / 1.12 = 892.86$.

## Effective rate under simple interest

The [[Effective Rate|effective rate of interest]] in year $n$ is the interest earned in the year divided by the amount at its start. Under simple interest it is

> $$i_n = \frac{i}{1 + i(n-1)}$$

The interest earned each year stays at $i$ per unit of principal, but the amount it is divided by grows, so $i_n$ falls from year to year.

> [!example]- A fund earns 5% simple interest. What is the effective rate of interest in year 6? {Example}
> - At the start of year 6 the fund is $1 + 0.05 \times 5 = 1.25$ per unit invested.
> - The interest earned in year 6 is $0.05$.
> - The effective rate in year 6 is $0.05 / 1.25 = 4\%$.

## Force of interest under simple interest

The [[Force of Interest|force of interest]] is $a'(t)/a(t)$. Under simple interest at rate $i$ it is

> $$\delta_t = \frac{i}{1 + it}$$

It falls as $t$ grows. An account that receives one deposit at time $s$ has accumulation function $1 + i(t - s)$ from that date, so its force of interest at time $t$ is $i/[1 + i(t - s)]$.

> [!example]- An account credits 8% simple interest on a deposit made at time 0. What is its force of interest at time 5? {Example}
> - $a(5) = 1 + 0.08 \times 5 = 1.4$.
> - $\delta_5 = 0.08 / 1.4 = 0.05714$.

## Simple interest for part of a year

For $0 < t < 1$, simple interest gives more than [[Compound Interest|compound interest]] at the same rate: $1 + it > (1+i)^t$. The two are equal at $t = 0$ and $t = 1$, and compound interest gives more after one year. A balance $B$ that earns simple interest for a fraction $t$ of a year grows to $B(1 + it)$.

> [!example]- What is this balance 3 months later? {Example}
> A loan's balance at the end of a year is $\$5{,}000$. The lender charges 8% simple interest within each year.
>
> > [!answer]-
> > - 3 months is $t = 0.25$ of a year.
> > - The balance is $5{,}000(1 + 0.08 \times 0.25) = 5{,}100$.
