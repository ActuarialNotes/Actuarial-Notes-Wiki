---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:74cb4d56fb92ff1da571723d902348e71c18ade319d4a61c0b7fce1f242c77f6
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-146, 176, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Level Payment Annuity.md
---

![[Media/Figures/Level_Payment_Annuity.svg|340]]

A **Level Payment Annuity** is an annuity whose payments are all the same amount. Its value is that amount, the payment $K$, times the value of the same annuity with payments of 1. For $n$ payments at the end of each period, at an [[Effective Rate|effective rate]] $i$ per period, the present value is

> $$\text{PV} = K\,a_{\overline{n}|i}$$

- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1, with $v = \frac{1}{1+i}$.

The factor $K$ multiplies depends on when the payments are made and on the date of the value:

| Payments | Valued at | Factor |
| :--- | :--- | :--- |
| end of each period | one period before the first | $a_{\overline{n}\vert} = \frac{1 - v^n}{i}$ |
| end of each period | the last payment | $s_{\overline{n}\vert} = \frac{(1+i)^n - 1}{i}$ |
| start of each period | the first payment | $\ddot{a}_{\overline{n}\vert} = \frac{1 - v^n}{d}$ |
| start of each period | one period after the last | $\ddot{s}_{\overline{n}\vert} = \frac{(1+i)^n - 1}{d}$ |
| end of each period, forever | one period before the first | $a_{\overline{\infty}\vert} = \frac{1}{i}$ |
| start of each period, forever | the first payment | $\ddot{a}_{\overline{\infty}\vert} = \frac{1}{d}$ |

Here $d = \frac{i}{1+i}$. A level payment annuity is a [[Level Annuity|level annuity]] when its term is finite and a [[Level Perpetuity|level perpetuity]] when its payments never stop.

> [!example]- $\$250$ is deposited at the end of each month for 10 years at $0.5\%$ a month. What is it worth just after the last deposit? {Example}
> - There are $12 \times 10 = 120$ deposits, at the monthly rate $0.005$.
> - The factor is $s_{\overline{120}|0.005} = \frac{(1.005)^{120} - 1}{0.005} = 163.879347$.
> - The accumulated value is $250 \times 163.879347 = 40{,}969.84$.

## Finding the level payment

Setting the value equal to a known amount and dividing by the factor gives the payment. For a loan of amount $L$ repaid by $n$ payments at the end of each period, and for a target accumulated value reached by $n$ deposits at the end of each period, the payments are

> $$K = \frac{L}{a_{\overline{n}|i}}$$

> $$K = \frac{\text{AV}}{s_{\overline{n}|i}}$$

- $\text{AV}$ is the target accumulated value at the time of the last deposit.
- $s_{\overline{n}|i} = \frac{(1+i)^n - 1}{i}$.

The payment of a level perpetuity-immediate is found the same way, as $i$ times its [[Level Perpetuity#Finding the payment from a price|price]].

> [!example]- A loan of $\$20{,}000$ at $i = 5\%$ is repaid by 5 level payments at the end of each year. What is each payment? {Example}
> - The annuity factor is $a_{\overline{5}|0.05} = \frac{1 - (1.05)^{-5}}{0.05} = 4.329477$.
> - The payment is $K = \frac{20{,}000}{4.329477} = 4{,}619.50$.

> [!example]- What deposit at the end of each year for 10 years reaches $\$50{,}000$ at the last deposit, at $i = 4\%$? {Example}
> - The accumulation factor is $s_{\overline{10}|0.04} = \frac{(1.04)^{10} - 1}{0.04} = 12.006107$.
> - The deposit is $K = \frac{50{,}000}{12.006107} = 4{,}164.55$.

## Level payments with a final lump sum

When a lump sum $C$ is paid at time $n$ with the last level payment, as on a [[Bonds|bond]] or a loan that ends with a large final payment, the present value is

> $$\text{PV} = K\,a_{\overline{n}|i} + C\,v^n$$

> [!example]- A loan of $\$100{,}000$ at $i = 6\%$ is repaid by 10 level yearly payments plus $\$20{,}000$ at time 10. What is each level payment? {Example}
> - The lump sum is worth $20{,}000\,(1.06)^{-10} = 11{,}167.90$ at time 0.
> - The level payments must have present value $100{,}000 - 11{,}167.90 = 88{,}832.10$.
> - With $a_{\overline{10}|0.06} = 7.360087$, the payment is $K = \frac{88{,}832.10}{7.360087} = 12{,}069.44$.
