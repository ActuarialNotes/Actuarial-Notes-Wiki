---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:bc451bcd44ddc1d146026a642bdb9d63de7680e246e7e02a13533c1d72983661
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §16 Theorem 16.3, PDF p.161, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 5
  open_critical: 0
  log: .verify/Concepts/Annuity Due.md
---

![[Media/Figures/Annuity_Due.svg|340]]

An **Annuity Due** is an annuity whose payments are made at the start of each period. An annuity-due of $n$ payments of 1 pays at times $0, 1, \ldots, n-1$. Its present value at the time of the first payment, at an [[Effective Rate|effective rate]] $i$ per period, is

> $$\ddot{a}_{\overline{n}|i} = 1 + v + \cdots + v^{n-1}$$

> $$\ddot{a}_{\overline{n}|i} = \frac{1 - v^n}{d}$$

- $d = \frac{i}{1+i} = 1 - v$ is the [[Effective Discount Rate|effective rate of discount]].
- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].

A level payment $K$ at the start of each period has present value $K\,\ddot{a}_{\overline{n}|}$. A monthly annuity-due for 18 years has $12 \times 18 = 216$ payments, valued at the effective rate per month.

> [!idea] The idea
> Each payment of an annuity-due is made one period before the matching payment of an [[Annuity Immediate|annuity-immediate]], so an annuity-due is worth $(1+i)$ times the annuity-immediate with the same payments.

The rule holds whether the payments are level or not. A perpetuity-due, an increasing annuity-due and a geometric annuity-due are each $(1+i)$ times the annuity-immediate's value.

> [!example]- A lease requires $\$800$ at the start of each year for 4 years. At $i = 5\%$, what is its present value? {Example}
> - The rate of discount is $d = \frac{0.05}{1.05} = 0.047619$.
> - The discount factor for 4 years is $v^4 = (1.05)^{-4} = 0.822702$.
> - The annuity factor is $\ddot{a}_{\overline{4}|} = \frac{1 - 0.822702}{0.047619} = 3.723248$.
> - The present value is $800 \times 3.723248 = 2{,}978.60$.

## Relation to the annuity-immediate

Moving every payment of an annuity-immediate one period earlier, or separating the first payment of the annuity-due from the rest, shows that the present value of an annuity-due is

> $$\ddot{a}_{\overline{n}|} = (1+i)\,a_{\overline{n}|}$$

> $$\ddot{a}_{\overline{n}|} = 1 + a_{\overline{n-1}|}$$

- $a_{\overline{n}|} = \frac{1 - v^n}{i}$ is the present value of an annuity-immediate of $n$ payments of 1.

The first box also reads $v\,\ddot{a}_{\overline{n}|} = a_{\overline{n}|}$. The annuity-due's value one period before its first payment is the annuity-immediate's value.

> [!example]- At $i = 5\%$, $a_{\overline{9}|} = 7.107822$. What is $\ddot{a}_{\overline{10}|}$? {Example}
> - The first of the 10 payments is made at once, and the other 9 form an annuity-immediate.
> - $\ddot{a}_{\overline{10}|} = 1 + 7.107822 = 8.107822$.
> - As a check, $(1.05)\,a_{\overline{10}|} = 1.05 \times 7.721735 = 8.107822$.

## Accumulated value

The accumulated value of an annuity-due of $n$ payments of 1, one period after the last payment, is

> $$\ddot{s}_{\overline{n}|i} = \frac{(1+i)^n - 1}{d}$$

> $$\ddot{s}_{\overline{n}|i} = (1+i)\,s_{\overline{n}|i}$$

- $s_{\overline{n}|i}$ is the [[Annuity Immediate#Accumulated value|accumulated value]] of the annuity-immediate.

It also equals $(1+i)^n\,\ddot{a}_{\overline{n}|}$. At the time of the last payment, one period earlier, the same payments are worth $s_{\overline{n}|}$, because the last payment has earned no interest yet.

> [!example]- $\$3{,}000$ is deposited at the start of each year for 15 years at $i = 5\%$. What is the fund worth at time 15? {Example}
> - The annuity-immediate factor is $s_{\overline{15}|} = \frac{(1.05)^{15} - 1}{0.05} = 21.578564$.
> - The annuity-due factor is $\ddot{s}_{\overline{15}|} = 1.05 \times 21.578564 = 22.657492$.
> - The fund at time 15 is $3{,}000 \times 22.657492 = 67{,}972.48$.
> - At time 14, just after the last deposit, it is $3{,}000\,s_{\overline{15}|} = 64{,}735.69$.

## Life annuities

On Exam FAM the number of payments is random. A [[Life Annuity|life annuity]]-due of 1 a year to $(x)$ makes $K_x + 1$ payments, where $K_x$ is the curtate [[Future Lifetime Random Variable|future lifetime]]. Its present value is

> $$\ddot{a}_{\overline{K_x+1}|} = \frac{1 - v^{K_x+1}}{d}$$

- $v^{K_x+1}$ is the present value of a whole life insurance of 1 paid at the end of the year of death, so the annuity's present value is a linear function of it.

> [!example]- At $i = 5\%$, $(x)$ dies in the third year. What is the present value of the life annuity-due of 1? {Example}
> - $(x)$ is alive at times 0, 1 and 2, so $K_x = 2$ and three payments are made.
> - The present value is $\ddot{a}_{\overline{3}|} = \frac{1 - (1.05)^{-3}}{0.047619} = 2.859410$.

> [!trap] Counting the last payment at time $n$
> The last payment of an annuity-due of $n$ payments is at time $n - 1$. Withdrawals at the start of years 16 through 19 are four payments at times 15 to 18, worth $\ddot{a}_{\overline{4}|}$ at time 15, not at time 16.
