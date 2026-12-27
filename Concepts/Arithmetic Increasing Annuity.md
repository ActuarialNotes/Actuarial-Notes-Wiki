---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:966356e90cdd50409fac363851c6756745b00bdd31c564af56204e396bd6d715
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.234-235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 Example 26.2 and (Is)_n, PDF p.235-236, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §26 Varying Annuity-Immediate, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §27 Varying Annuity-Due, PDF p.249, 251, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Arithmetic Increasing Annuity.md
---

![[Media/Figures/Arithmetic_Increasing_Annuity.svg|340]]

An **Arithmetic Increasing Annuity** is an annuity whose payments increase by the same amount each period. The increasing annuity-immediate pays $1, 2, \ldots, n$ at the ends of periods $1, 2, \ldots, n$, and at an effective rate $i$ per period its present value, $(Ia)_{\overline{n}|}$, is

> $$(Ia)_{\overline{n}|} = \sum_{t=1}^{n} t\,v^t$$

> $$(Ia)_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - n v^n}{i}$$

- $v = \frac{1}{1+i}$.
- $\ddot{a}_{\overline{n}|}$ is the present value of an [[Annuity Due|annuity-due]] of 1 for $n$ periods.

Payments of $X, 2X, \ldots, nX$ are $X$ times these payments, so their present value is $X\,(Ia)_{\overline{n}|}$.

> [!example]- At 6%, what is the present value of $\$100$, $\$200$, $\$300$, $\$400$ and $\$500$ paid at the ends of years 1 to 5? {Example}
> - The payments are 100 times $1, 2, 3, 4, 5$, so the present value is $100\,(Ia)_{\overline{5}|}$.
> - $\ddot{a}_{\overline{5}|} = 4.465106$ and $5v^5 = 5 \times 0.747258 = 3.736291$.
> - $(Ia)_{\overline{5}|} = (4.465106 - 3.736291)/0.06 = 12.146912$.
> - The present value is $100 \times 12.146912 = 1{,}214.69$.

## Accumulated value

The [[Accumulated Value|accumulated value]] at time $n$ of the payments $1, 2, \ldots, n$ is

> $$(Is)_{\overline{n}|} = (1+i)^n\,(Ia)_{\overline{n}|}$$

> $$(Is)_{\overline{n}|} = \frac{\ddot{s}_{\overline{n}|} - n}{i}$$

- $\ddot{s}_{\overline{n}|}$ is the accumulated value of an annuity-due of 1 for $n$ periods.

> [!example]- At 6%, what is the value at time 5 of $\$100$, $\$200$, $\$300$, $\$400$ and $\$500$ paid at times 1 to 5? {Example}
> - $\ddot{s}_{\overline{5}|} = 5.975319$.
> - $(Is)_{\overline{5}|} = (5.975319 - 5)/0.06 = 16.255309$.
> - The accumulated value is $100 \times 16.255309 = 1{,}625.53$, which is also $1{,}214.69 \times 1.06^5$.

## First payment $P$, increasing by $Q$

When the first payment is $P$ and each later payment is $Q$ more than the one before, the payments are $P, P+Q, \ldots, P+(n-1)Q$ at the ends of periods $1, \ldots, n$. Their present value is

> $$\text{PV} = P\,a_{\overline{n}|} + Q\,\frac{a_{\overline{n}|} - n v^n}{i}$$

> $$\text{PV} = (P - Q)\,a_{\overline{n}|} + Q\,(Ia)_{\overline{n}|}$$

- $a_{\overline{n}|}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.

In the first form, the stream is a level annuity of the first payment $P$ plus $Q$ times an increasing annuity whose payments are $0, 1, \ldots, n-1$. In the second, it is a level annuity of $P - Q$ plus $Q$ times the increasing annuity. Present value is linear, so the values of the pieces add.

> [!example]- At 5%, what is the present value of 10 annual payments that start at $\$200$ at the end of year 1 and increase by $\$50$ a year? {Example}
> - $P = 200$, $Q = 50$ and $n = 10$.
> - $a_{\overline{10}|} = 7.721735$ and $10v^{10} = 6.139133$.
> - $(a_{\overline{10}|} - 10v^{10})/0.05 = 31.652048$.
> - The present value is $200 \times 7.721735 + 50 \times 31.652048 = 3{,}126.95$.

## Increasing annuity-due

When the payments $1, 2, \ldots, n$ are made at the start of each period instead, each is one period earlier, and the present value is

> $$(I\ddot{a})_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - n v^n}{d}$$

- $d = \frac{i}{1+i}$ is the [[Effective Discount Rate|effective rate of discount]], so $(I\ddot{a})_{\overline{n}|} = (1+i)\,(Ia)_{\overline{n}|}$.

> [!example]- At 5%, what is the present value of $\$10$, $\$20$, $\$30$ and $\$40$ paid at times 0, 1, 2 and 3? {Example}
> - $\ddot{a}_{\overline{4}|} = 3.723248$, $4v^4 = 3.290810$ and $d = 0.05/1.05 = 0.047619$.
> - $(I\ddot{a})_{\overline{4}|} = (3.723248 - 3.290810)/0.047619 = 9.081201$.
> - The present value is $10 \times 9.081201 = 90.81$.

## An increasing annuity as a sum of level annuities

The payments $1, 2, \ldots, n$ are $n$ level annuities-immediate of 1 stacked on each other. The $k$th starts at the end of period $k$ and has $n - k + 1$ payments. Valuing each one period before its first payment and discounting to time 0 gives

> $$(Ia)_{\overline{n}|} = \sum_{k=1}^{n} v^{k-1}\,a_{\overline{n-k+1}|}$$

Accumulating each to time $n$ instead gives

> $$(Is)_{\overline{n}|} = \sum_{k=1}^{n} s_{\overline{n-k+1}|}$$

> [!example]- At 10%, what is $(Ia)_{\overline{3}|}$ found as a sum of level annuities? {Example}
> - The first level annuity pays 1 at times 1, 2, 3 and is worth $a_{\overline{3}|} = 2.486852$.
> - The second pays 1 at times 2, 3 and is worth $v\,a_{\overline{2}|} = 1.577761$.
> - The third pays 1 at time 3 and is worth $v^2 a_{\overline{1}|} = 0.751315$.
> - $(Ia)_{\overline{3}|} = 2.486852 + 1.577761 + 0.751315 = 4.815928$.

> [!trap] Using $a_{\overline{n}|}$ in place of $\ddot{a}_{\overline{n}|}$
> The numerator of $(Ia)_{\overline{n}|}$ is $\ddot{a}_{\overline{n}|} - nv^n$, even though the payments are made at the end of each period. With $a_{\overline{5}|} = 4.212364$ at 6%, the slip gives $(4.212364 - 3.736291)/0.06 = 7.93$ instead of $12.15$.
