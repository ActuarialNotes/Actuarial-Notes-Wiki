---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:db228bacad254b71b3e7d51b7e5feb59939a169291e247dc8a1dc902ebdb77d5
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 Varying Annuity-Immediate, arithmetic progression, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 5, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §26 Varying Annuity-Immediate, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Decreasing Annuity.md
---

![[Media/Figures/Decreasing_Annuity.svg|340]]

A **Decreasing Annuity** is an annuity whose payments decrease by the same amount each period. The decreasing annuity-immediate pays $n, n-1, \ldots, 1$ at the ends of periods $1, 2, \ldots, n$, and at an effective rate $i$ per period its present value, $(Da)_{\overline{n}|}$, is

> $$(Da)_{\overline{n}|} = \frac{n - a_{\overline{n}|}}{i}$$

- $a_{\overline{n}|}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.

> [!example]- At 6%, what is the present value of $\$500$, $\$400$, $\$300$, $\$200$ and $\$100$ paid at the ends of years 1 to 5? {Example}
> - The payments are 100 times $5, 4, 3, 2, 1$, so the present value is $100\,(Da)_{\overline{5}|}$.
> - $a_{\overline{5}|} = 4.212364$.
> - $(Da)_{\overline{5}|} = (5 - 4.212364)/0.06 = 13.127270$.
> - The present value is $100 \times 13.127270 = 1{,}312.73$.

## Accumulated value

The [[Accumulated Value|accumulated value]] at time $n$ of the payments $n, n-1, \ldots, 1$ is

> $$(Ds)_{\overline{n}|} = (1+i)^n\,(Da)_{\overline{n}|}$$

> $$(Ds)_{\overline{n}|} = \frac{n(1+i)^n - s_{\overline{n}|}}{i}$$

- $s_{\overline{n}|}$ is the accumulated value of an annuity-immediate of 1 for $n$ periods.

> [!example]- At 6%, what is the value at time 5 of $\$500$, $\$400$, $\$300$, $\$200$ and $\$100$ paid at times 1 to 5? {Example}
> - $5(1.06)^5 = 6.691128$ and $s_{\overline{5}|} = 5.637093$.
> - $(Ds)_{\overline{5}|} = (6.691128 - 5.637093)/0.06 = 17.567249$.
> - The accumulated value is $100 \times 17.567249 = 1{,}756.72$.

## First payment $P$, decreasing by $Q$

When the first payment is $P$ and each later payment is $Q$ less than the one before, the payments are $P, P-Q, \ldots, P-(n-1)Q$ at the ends of periods $1, \ldots, n$. The $k$th payment is $(P - nQ) + Q(n - k + 1)$, a level part plus $Q$ times the decreasing annuity's $k$th payment, so the present value is

> $$\text{PV} = (P - nQ)\,a_{\overline{n}|} + Q\,(Da)_{\overline{n}|}$$

The same payments are a level annuity of $P + Q$ less $Q$ times the [[Arithmetic Increasing Annuity|increasing annuity]] $1, 2, \ldots, n$, so the present value is also

> $$\text{PV} = (P + Q)\,a_{\overline{n}|} - Q\,(Ia)_{\overline{n}|}$$

An accumulated value is split the same way, with $s_{\overline{n}|}$ and $(Ds)_{\overline{n}|}$ in place of $a_{\overline{n}|}$ and $(Da)_{\overline{n}|}$.

> [!example]- At 5%, what is the present value of 10 annual payments that start at $\$1{,}200$ at the end of year 1 and decrease by $\$100$ a year? {Example}
> - $P = 1{,}200$, $Q = 100$ and $n = 10$, so the level part is $P - nQ = 200$ and the payments are $200 + 100 \times (10, 9, \ldots, 1)$.
> - $a_{\overline{10}|} = 7.721735$ and $(Da)_{\overline{10}|} = (10 - 7.721735)/0.05 = 45.565301$.
> - The present value is $200 \times 7.721735 + 100 \times 45.565301 = 6{,}100.88$.

## Increasing and decreasing annuities together

In every period the payments $1, 2, \ldots, n$ and $n, n-1, \ldots, 1$ add to $n + 1$, so

> $$(Ia)_{\overline{n}|} + (Da)_{\overline{n}|} = (n+1)\,a_{\overline{n}|}$$

> [!example]- At 5%, what is $(Ia)_{\overline{10}|} + (Da)_{\overline{10}|}$? {Example}
> - The two streams together pay 11 at the end of each of 10 years.
> - The sum is $11\,a_{\overline{10}|} = 11 \times 7.721735 = 84.939$.

> [!trap] Taking the last payment as the level part
> The level part of $P, P-Q, \ldots, P-(n-1)Q$ is $P - nQ$, one step below the last payment. For $1{,}200$ falling by $100$ over 10 years, the level part is $200$, not the last payment of $300$. Using $300$ adds $100\,a_{\overline{10}|} = 772.17$ to the present value.
