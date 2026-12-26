---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:334d11795b9c573b3ad84e38858d5fbb5660542cc434ce9a52720510326c58dd
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-146, 160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/Annuities.md
---

![[Media/Figures/Annuities.svg|340]]

**Annuities** are series of payments made at equal intervals of time. On Exam FM every annuity is an annuity-certain, whose payments are certain to be made for the whole [[Term of Annuity|term]]. A [[Life Annuity|life annuity]], on Exam FAM and ALTAM, pays only while a person survives.

The value of an annuity on any date is the sum of the values of its payments on that date. At an [[Effective Rate|effective rate of interest]] $i$ per payment period, the [[Present Value|present value]] of payments $C_t$ at times $t$ is

> $$\text{PV} = \sum_t C_t\,v^t$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]], so $v^t$ is the present value of 1 paid at time $t$.

A stream of payments can be split into parts, such as a level part and the increases on top of it. Its present value is the sum of the parts' present values.

## Kinds of annuity

An annuity is described by when its payments fall and by whether they change. For $n$ payments of 1, the present values are:

| Annuity | Payments | Present value |
| :--- | :--- | :--- |
| [[Annuity Immediate]] | end of each period, times $1$ to $n$ | $a_{\overline{n}\vert} = \frac{1-v^n}{i}$ |
| [[Annuity Due]] | start of each period, times $0$ to $n-1$ | $\ddot{a}_{\overline{n}\vert} = \frac{1-v^n}{d} = (1+i)\,a_{\overline{n}\vert}$ |
| [[Perpetuity]] | every period, forever | $a_{\overline{\infty}\vert} = \frac{1}{i}$ |
| [[Deferred Annuity]] | first payment at time $k+1$ | $v^k\,a_{\overline{n}\vert}$ |
| [[Payable m-thly]] | $\frac{1}{m}$ at the end of each $m$th of a period | $a^{(m)}_{\overline{n}\vert}$ |
| [[Payable Continuously]] | at a rate of 1 per period, without a break | $\bar{a}_{\overline{n}\vert}$ |

Here $d = \frac{i}{1+i}$ is the [[Effective Discount Rate|effective rate of discount]]. Each also has an accumulated value, $s_{\overline{n}|}$ for the annuity-immediate and $\ddot{s}_{\overline{n}|}$ for the annuity-due.

A [[Level Payment Annuity|level payment annuity]] pays the same amount every period. A [[Level Annuity|level annuity]] does so for a finite term and a [[Level Perpetuity|level perpetuity]] forever. [[Non-level Annuities|Non-level annuities]] change their payments, in [[Arithmetic Increasing Annuity|arithmetic]] or [[Geometric Increasing Annuity|geometric]] progression or in no pattern.

> [!example]- At $i = 5\%$, what are 10 yearly payments of $\$2{,}000$ worth if paid at the end of each year, and at the start? {Example}
> - At the end of each year they are an annuity-immediate, with $a_{\overline{10}|} = \frac{1 - (1.05)^{-10}}{0.05} = 7.721735$.
> - Their present value is $2{,}000 \times 7.721735 = 15{,}443.47$.
> - At the start of each year they are an annuity-due, worth $1.05$ times as much.
> - Their present value is $1.05 \times 15{,}443.47 = 16{,}215.64$.

## Value on another date

A formula for an annuity gives its value on one date. For an annuity-immediate it is one period before the first payment, and for an annuity-due it is the date of the first payment. The value $t$ periods later is that value times $(1+i)^t$, and $t$ periods earlier it is that value times $v^t$.

On a date inside the term, the payments already made are accumulated and the payments still to come are discounted. This is the [[Current Value|current value]]. For an annuity-immediate of $n$ payments of 1, the current value at time $t$, just after the $t$th payment, is

> $$(1+i)^t\,a_{\overline{n}|}$$

> $$s_{\overline{t}|} + a_{\overline{n-t}|}$$

- $s_{\overline{t}|}$ is the [[Annuity Immediate#Accumulated value|accumulated value]] of the $t$ payments made.
- $a_{\overline{n-t}|}$ is the present value of the $n - t$ payments to come.

> [!example]- At $i = 4\%$, what is an 8-year annuity-immediate of $\$1{,}000$ a year worth at time 3, just after the third payment? {Example}
> - The three payments made are worth $1{,}000\,s_{\overline{3}|} = 3{,}121.60$.
> - The five payments to come are worth $1{,}000\,a_{\overline{5}|} = 4{,}451.82$.
> - The value at time 3 is $3{,}121.60 + 4{,}451.82 = 7{,}573.42$.
> - The value at time 0, $1{,}000\,a_{\overline{8}|} = 6{,}732.74$, moved forward three years gives the same: $6{,}732.74 \times (1.04)^3 = 7{,}573.42$.
