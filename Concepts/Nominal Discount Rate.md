---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:7542ea5c327634b97a43fa918835039fac5ab79d138253a0e79b574f22e06b3d
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.68-69, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 349, solutions PDF pp.92-93, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Nominal Discount Rate.md
---

A **Nominal Discount Rate** $d^{(m)}$ is a quoted annual rate of discount payable (convertible) $m$ times a year. The year is split into $m$ periods of length $1/m$, and each is charged discount at the effective rate $d^{(m)}/m$, paid at the **beginning** of that period.

Over $t$ years, a unit accumulates under $d^{(m)}$ to

> $$a(t) = \left(1 - \frac{d^{(m)}}{m}\right)^{-mt}$$

- $d^{(m)}/m$ is the [[Effective Discount Rate|effective discount rate]] for each $m$th of a year.

The quoted $d^{(m)}$ is $m$ times the rate per period. It is not the rate of discount over the year. Its counterpart for interest paid at the end of each period is the [[Nominal Interest Rate|nominal interest rate]] $i^{(m)}$.

> [!example]- What is $\$1{,}000$ worth after 3 years at 8% discount convertible quarterly, and at 8% interest convertible quarterly? {Example}
> - Each quarter is charged discount at $0.08/4 = 0.02$ in advance, and 3 years is $4 \times 3 = 12$ quarters.
> - Under discount the deposit is worth $1{,}000(0.98)^{-12} = 1{,}274.35$.
> - Under interest it is worth $1{,}000(1.02)^{12} = 1{,}268.24$.
> - At the same quoted rate the discount fund grows faster, 8.417% effective a year against 8.243%.
> - A discount of 2% charged in advance is $0.02/0.98 = 2.041\%$ interest on the balance actually invested each quarter.

## Present value

Discounting runs the other way. The present value of $1$ due at time $t$ is

> $$\left(1 - \frac{d^{(m)}}{m}\right)^{mt}$$

> [!example]- At 6% discount convertible semiannually, what is the present value of $\$1{,}000$ due in 6 years? {Example}
> - The discount rate per half-year is $0.06/2 = 0.03$, and 6 years is 12 half-years.
> - The present value is $1{,}000(0.97)^{12} = 693.84$.

## Rates convertible less often than once a year

$m$ need not be a whole number. A rate "compounded every two years" has $m = \tfrac{1}{2}$, so discount of $d^{(1/2)}/0.5 = 2d^{(1/2)}$ is charged at the start of each two-year period.

> [!example]- At a nominal rate of discount of 10% compounded every two years, what is the present value of $\$5{,}000$ due in 6 years? {Example}
> - Here $m = \tfrac{1}{2}$, so each two-year period is charged $0.10/0.5 = 0.20$.
> - 6 years is $0.5 \times 6 = 3$ periods.
> - The present value is $5{,}000(1 - 0.20)^{3} = 5{,}000(0.8)^3 = 2{,}560$.

## Equivalent annual effective rate

The nominal rate equivalent to an annual effective rate of interest $i$ is

> $$d^{(m)} = m\left[1 - v^{1/m}\right]$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]], and $v = 1 - d$ for the annual effective rate of discount $d$.

How $d^{(m)}$ ranks against $i^{(m)}$ and the force of interest $\delta$ is the [[Nominal Discount Rate Convertible m-thly#Order of the rates|order of the rates]].

> [!example]- A nominal rate of discount of 10% is compounded every two years. What is the equivalent annual effective rate of discount? {Example}
> - With $m = \tfrac{1}{2}$, the formula gives $0.10 = 0.5\left[1 - v^{2}\right]$, so $v^2 = 0.8$.
> - One year is half a period, so $1 - d = v = (0.8)^{1/2} = 0.894427$.
> - The annual effective rate of discount is $d = 10.557\%$.
