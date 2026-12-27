---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:fa42d5ebdd293492f269d338bc8c5aee94ea2bf899e01f739e04d18d47770513
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Future Value.md
---

![[Media/Figures/Future_Value.svg|340]]

The **Future Value** of a set of cash flows at a given date is their value at that date when every cash flow occurs on or before it, so that each is [[Accumulated Value|accumulated]] to the date with interest.

At an [[Effective Rate|effective rate of interest]] $i$ per period, the future value of a payment $C$ after $n$ periods is

> $$\text{FV} = C(1+i)^n$$

- $(1+i)^n$ is the accumulation factor for $n$ periods.
- $n$ is measured in periods of the rate $i$.

Future value and [[Present Value|present value]] are opposite moves. Multiplying by $(1+i)^n$ moves an amount $n$ periods forward, and multiplying by $v^n$ moves it $n$ periods back.

> [!example]- At an effective annual rate of 7%, what is the future value of $\$5{,}000$ after 6 years? {Example}
> - The accumulation factor for 6 years is $(1.07)^6 = 1.500730$.
> - The future value is $5{,}000 \times 1.500730 = 7{,}503.65$.

## Future value of a set of cash flows

A payment made at time $t$ earns interest for $n - t$ periods before time $n$. The future value at time $n$ of cash flows $C_t$ made at times $t \le n$ is

> $$\text{FV} = \sum_{t \le n} C_t\,(1+i)^{n-t}$$

- The sum has one term for each payment.

A stream of level payments is an [[Annuity Immediate|annuity-immediate]] when each payment is at the end of a period and an [[Annuity Due|annuity-due]] when each is at the start. Setting the future value of level deposits equal to a target amount and solving gives the deposit needed to reach it.

> [!example]- What is the future value of these deposits at the end of year 4? {Example}
> $\$500$ is deposited at the start of each year for 4 years, at an effective annual rate of 6%.
>
> > [!answer]-
> > - The four deposits earn interest for 4, 3, 2 and 1 years.
> > - The future value is $500\left[(1.06)^4 + (1.06)^3 + (1.06)^2 + 1.06\right]$.
> > - This is $500\,\ddot{s}_{\overline{4}|0.06} = 500 \times 4.637093 = 2{,}318.55$.

## Future value when the interest rate changes

When the rate changes during the term, an amount is accumulated at the first rate to the date of the change, and that value is accumulated at the new rate from there. For rates $i_1$ for $n_1$ periods and then $i_2$ for $n_2$ periods, the future value of $C$ is

> $$\text{FV} = C(1+i_1)^{n_1}(1+i_2)^{n_2}$$

Under an [[Accumulation Function|accumulation function]] $a(t)$, an amount invested at time $t$ has value $C\,\frac{a(n)}{a(t)}$ at time $n$.

> [!example]- $\$1{,}000$ earns 5% a year for 3 years and then 3% a year for 2 years. What is its future value after 5 years? {Example}
> - At the end of year 3 the amount is $1{,}000(1.05)^3 = 1{,}157.63$.
> - That value earns 3% for 2 more years, to $1{,}157.63(1.03)^2 = 1{,}228.12$.

> [!trap] Counting the years a deposit earns interest
> A deposit at the start of year 1 earns interest for $n$ years by the end of year $n$, and a deposit at the end of year 1 earns it for $n - 1$. For the four deposits of $\$500$ above, made instead at the end of each year, the future value is $500\,s_{\overline{4}|0.06} = 2{,}187.31$, not $2{,}318.55$.
