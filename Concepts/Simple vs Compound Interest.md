---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:d6f14f27c90b980798e76cd5e82ff4d8c06284ec053c8655174121e716a4cca1
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.28, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41-43, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.58, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.84, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.100-102, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Simple vs Compound Interest.md
---

**Simple vs Compound Interest** is the comparison of the two ways interest can accrue on a [[Principal|principal]]. Under [[Simple Interest|simple interest]] only the original principal earns interest, so a unit grows linearly. Under [[Compound Interest|compound interest]] the interest earned each period is reinvested and itself earns interest, so a unit grows exponentially.

At rate $i$ a year, the two [[Accumulation Function|accumulation functions]] after $t$ years are

> $$a_{\text{simple}}(t) = 1 + it$$

> $$a_{\text{compound}}(t) = (1+i)^t$$

## Which grows faster

For $i > 0$ the two agree at $t = 0$ and $t = 1$. Compound interest gives **less** than simple interest for $0 < t < 1$ and **more** for $t > 1$, so

> $$(1+i)^t \begin{cases} < 1 + it & 0 < t < 1 \\ = 1 + it & t = 0 \text{ or } t = 1 \\ > 1 + it & t > 1 \end{cases}$$

> [!example]- $\$1{,}000$ is invested at 8% a year. What is it worth after 6 months and after 3 years, under simple and under compound interest? {Example}
> - After 6 months, $t = 0.5$. Simple interest gives $1{,}000(1 + 0.08 \times 0.5) = 1{,}040.00$.
> - Compound interest gives $1{,}000(1.08)^{0.5} = 1{,}039.23$, so simple interest is ahead.
> - After 3 years, $t = 3$. Simple interest gives $1{,}000(1 + 0.08 \times 3) = 1{,}240.00$.
> - Compound interest gives $1{,}000(1.08)^3 = 1{,}259.71$, so compound interest is ahead.

## Effective rate in each period

Simple interest adds a constant **amount** each period, so its effective rate in period $n$ falls over time. It is

> $$i_n = \frac{i}{1 + i(n-1)}$$

Compound interest adds a constant **proportion**, so its effective rate is $i$ in every period.

> [!example]- At 5% a year, what is the effective rate of interest in year 6 under simple and under compound interest? {Example}
> - Under simple interest, $i_6 = 0.05/(1 + 0.05 \times 5) = 0.05/1.25 = 4\%$.
> - Under compound interest, the effective rate is 5% in year 6, as in every year.

## The comparison date in an equation of value

With compound interest an [[Equation of Value|equation of value]] gives the same answer at any comparison date. With simple interest the answer depends on the [[Equation of Value#The comparison date under simple interest|comparison date]] chosen.

> [!example]- What is $P$ with a comparison date of time 6, and with one of time 10? {Example}
> An insurer owes a claimant $\$500$ now and $\$500$ in 4 years. It agrees instead to pay a single amount $P$ at time 6. Interest is 6% simple from the date each payment is made. Compare the answer with 6% compound interest.
>
> > [!answer]-
> > - At time 6, the first $\$500$ has earned 6 years of interest and the second 2 years, so each is worth $500(1.36) = 680$ and $500(1.12) = 560$.
> > - That gives $P = 680 + 560 = 1{,}240.00$.
> > - At time 10, the two payments are worth $500(1.6) = 800$ and $500(1.36) = 680$, and $P$ itself earns 4 years of interest, so $1.24P = 1{,}480$.
> > - That gives $P = 1{,}480/1.24 = 1{,}193.55$, a different answer.
> > - Under 6% compound interest at time 6, the payments are worth $500(1.06)^6 = 709.26$ and $500(1.06)^2 = 561.80$, so $P = 1{,}271.06$.
> > - A comparison date of time 10 gives the same $1{,}271.06$.

## Simple and compound discount

The discount counterparts are simple discount and [[Effective Discount Rate#Compound discount|compound discount]]. At a rate of discount $d$, the present value of 1 due in $t$ years under simple discount is

> $$a(t)^{-1} = 1 - dt$$

and under compound discount it is

> $$a(t)^{-1} = (1-d)^t$$

> [!example]- At a rate of discount of 6%, what is the present value of $\$1{,}000$ due in 2 years under simple and under compound discount? {Example}
> - Under simple discount it is $1{,}000(1 - 0.06 \times 2) = 880.00$.
> - Under compound discount it is $1{,}000(0.94)^2 = 883.60$.
