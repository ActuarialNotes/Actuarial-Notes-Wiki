---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:f1d84406487b5a499683200b2c2e163d7a912e554a2a5c4003697f7fed332b89
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 112, solutions PDF p.32, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.93, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Accumulated Value.md
---

![[Media/Figures/Accumulated_Value.svg|340]]

The **Accumulated Value** of a payment at a later date is the amount the payment grows to by that date with interest. At an [[Effective Rate|effective rate of interest]] $i$ per period, the accumulated value at time $n$ of a payment $C$ made at time $t \le n$ is

> $$\text{AV} = C\,(1+i)^{n-t}$$

- $n - t$ is the number of periods from the payment to the valuation date, and it may be fractional.

A single amount $P$ invested at time 0 accumulates to $P(1+i)^n$ after $n$ periods. Under any [[Accumulation Function|accumulation function]] $a(t)$, the payment is multiplied by the [[Accumulation Function#Accumulation factor|accumulation factor]] $a(n)/a(t)$ in place of $(1+i)^{n-t}$. Under a [[Variable Force of Interest|force of interest]] $\delta_r$ that factor is $\exp\left(\int_t^n \delta_r\,dr\right)$, and under a constant force $\delta$ it is $e^{\delta(n-t)}$. When the rate changes from one period to the next, the factor is the [[Accumulation Function#Accumulation when the rate changes|product of the accumulation factors]] for each period.

> [!example]- At 5% a year, what is the accumulated value at time 4 of $\$800$ paid at time 2? {Example}
> - The payment earns interest for $4 - 2 = 2$ years.
> - The accumulated value is $800 \times 1.05^2 = 800 \times 1.1025 = 882.00$.

## Accumulated value of a set of cash flows

The accumulated value of a set of cash flows at time $n$ is the sum of the accumulated values of the payments made on or before time $n$:

> $$\text{AV} = \sum_{t \le n} C_t\,(1+i)^{n-t}$$

- $C_t$ is the cash flow at time $t$.

A payment made after time $n$ is not part of the accumulated value at time $n$. The accumulated value at time $n$ also equals the [[Present Value|present value]] at time 0 multiplied by $(1+i)^n$. A value found at one date is carried to a later date $k$ periods on by multiplying it by $(1+i)^k$.

> [!example]- At 5% a year, what is the accumulated value at time 4 of $\$500$ paid at time 0 and $\$800$ paid at time 2? {Example}
> - The $\$500$ earns interest for 4 years: $500 \times 1.05^4 = 607.75$.
> - The $\$800$ earns interest for 2 years: $800 \times 1.05^2 = 882.00$.
> - The accumulated value is $607.75 + 882.00 = 1{,}489.75$.

## Deposits and withdrawals

A withdrawal is subtracted from the fund at the time it is made, and the balance left is accumulated from that time. A deposit is added at the time it is made and earns interest from then on.

A level deposit that reaches a target is found by setting the sum of the accumulated values of the deposits at the target date equal to the target, and solving for the deposit.

> [!example]- How much must be deposited at times 0, 1 and 2, at 6% a year, to have $\$10{,}000$ at time 3? {Example}
> - A deposit $X$ at time 0, 1 and 2 earns interest for 3, 2 and 1 years.
> - The accumulated value at time 3 is $X(1.06^3 + 1.06^2 + 1.06) = 3.374616\,X$.
> - Setting $3.374616\,X = 10{,}000$ gives $X = 2{,}963.30$.

> [!example]- $\$1{,}000$ is deposited at time 0 at 5% a year, and $\$300$ is withdrawn at time 2. What is the fund worth at time 5? {Example}
> - At time 2 the fund is $1{,}000 \times 1.05^2 = 1{,}102.50$.
> - After the withdrawal the balance is $1{,}102.50 - 300 = 802.50$.
> - At time 5 the fund is $802.50 \times 1.05^3 = 928.99$.

## Reinvestment at another rate

When cash flows received during an investment are reinvested at a reinvestment rate $j$, each one is accumulated at $j$ to the end of the term. The accumulated values are summed into one value at the end. A level payment $C$ received at the end of each of three years and reinvested at $j$ accumulates to $C\left[(1+j)^2 + (1+j) + 1\right]$ at time 3.

When the reinvestment rate changes at time $k$, the payments made before $k$ are accumulated to time $k$ at the first rate. That value then grows at the second rate to the end of the term, and the payments made after $k$ are accumulated at the second rate alone.

> [!example]- $\$100$ is received at the end of each of 3 years and reinvested at 4%. What is the accumulated value at time 3? {Example}
> - The first payment is reinvested for 2 years, the second for 1 year and the third for none.
> - The accumulated value is $100(1.04^2 + 1.04 + 1) = 100 \times 3.1216 = 312.16$.

## Accumulated value under simple interest

Under [[Simple Interest|simple interest]] at rate $i$, each deposit earns interest from the date it is made. A deposit $C$ made at time $t$ is worth $C\left[1 + i(n - t)\right]$ at time $n$.

When a fund uses an effective rate at year ends and simple interest within a year, a balance part way through a year is the balance at the end of the year before, accumulated at simple interest for the fraction of the year that has passed.

> [!trap] Accumulating a payment that comes after the valuation date
> A payment made after time $n$ is discounted to time $n$, not accumulated, when the [[Current Value|current value]] at time $n$ is wanted. The accumulated value at time $n$ leaves it out.
