---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:80e20b61386efa36a011b86dd8dd00389c7cf597d92550c14d2594f09117a8ae
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 160, solutions PDF p.42, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 169, solutions PDF p.44, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.234-238, 249-251, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Increasing Annuity.md
---

An **Increasing Annuity** is an [[Annuities|annuity]] whose payments rise over its term. Exam FM examines two patterns. Payments that rise by a fixed amount each period form an [[Arithmetic Increasing Annuity|arithmetic increasing annuity]]. Payments that rise by a fixed percentage form a [[Geometric Increasing Annuity|geometric increasing annuity]], which with no end date is a [[Geometric Increasing Perpetuity|geometric increasing perpetuity]].

The standard symbols belong to the arithmetic family with payments $1, 2, 3, \ldots, n$, one per period. At an effective rate $i$ per period, the present value of the increasing annuity-immediate is

> $$(Ia)_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - nv^n}{i}$$

- $(Ia)_{\overline{n}|}$ values payments $1, 2, \ldots, n$ at the ends of periods $1$ to $n$, one period before the first payment.
- $\ddot{a}_{\overline{n}|}$ is the present value of an [[Annuity Due|annuity-due]] of 1 for $n$ periods.
- $v = \frac{1}{1+i}$.

> [!example]- At 5%, what is the present value of $\$100$, $\$200$, …, $\$1{,}000$ paid at the ends of years 1 to 10? {Example}
> - The payments are 100 times $1, 2, \ldots, 10$, so the present value is $100\,(Ia)_{\overline{10}|}$.
> - $\ddot{a}_{\overline{10}|} = 8.107822$ and $10v^{10} = 6.139133$.
> - $(Ia)_{\overline{10}|} = (8.107822 - 6.139133)/0.05 = 39.373783$.
> - The present value is $100 \times 39.373783 = 3{,}937.38$.

## Accumulated value

The [[Accumulated Value|accumulated value]] of the payments $1, 2, \ldots, n$ at the last payment is

> $$(Is)_{\overline{n}|} = \frac{\ddot{s}_{\overline{n}|} - n}{i}$$

- $\ddot{s}_{\overline{n}|}$ is the accumulated value of an annuity-due of 1 for $n$ periods.
- $(Is)_{\overline{n}|} = (1+i)^n\,(Ia)_{\overline{n}|}$.

> [!example]- At 5%, what is a fund worth just after deposits of $\$100$, $\$200$, …, $\$1{,}000$ at the ends of years 1 to 10? {Example}
> - The deposits are 100 times $1, 2, \ldots, 10$, so the value is $100\,(Is)_{\overline{10}|}$.
> - $s_{\overline{10}|} = 12.577893$, so $\ddot{s}_{\overline{10}|} = 1.05 \times 12.577893 = 13.206787$.
> - $(Is)_{\overline{10}|} = (13.206787 - 10)/0.05 = 64.135743$.
> - The fund is worth $100 \times 64.135743 = 6{,}413.57$.
> - The deposits total $\$5{,}500$, so $\$913.57$ of the fund is interest.

## Increasing annuity-due

When the payments $1, 2, \ldots, n$ are made at the start of each period, the formulas divide by $d$ instead of $i$. The present value at the first payment is

> $$(I\ddot{a})_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - nv^n}{d}$$

and the accumulated value one period after the last payment is

> $$(I\ddot{s})_{\overline{n}|} = \frac{\ddot{s}_{\overline{n}|} - n}{d}$$

- $d = \frac{i}{1+i}$ is the [[Effective Discount Rate|effective rate of discount]].

> [!example]- At 5%, what is the present value of $\$1$, $\$2$, $\$3$ and $\$4$ paid at times 0, 1, 2 and 3? {Example}
> - $d = 0.05/1.05 = 0.047619$.
> - $\ddot{a}_{\overline{4}|} = 3.723248$ and $4v^4 = 3.290810$.
> - The present value is $(I\ddot{a})_{\overline{4}|} = (3.723248 - 3.290810)/0.047619 = 9.0812$.

## Increasing perpetuity

With no end date, the present value of the increasing [[Perpetuity|perpetuity]]-immediate $1, 2, 3, \ldots$ is

> $$(Ia)_{\overline{\infty}|} = \frac{1}{i} + \frac{1}{i^2}$$

- $\frac{1}{i} + \frac{1}{i^2} = \frac{1}{i\,d}$.

The present value of the increasing perpetuity-due, with the first payment of 1 made now, is

> $$(I\ddot{a})_{\overline{\infty}|} = \frac{1}{d^2}$$

> [!example]- At 8%, how much must be endowed today to pay $\$1{,}000$, $\$2{,}000$, $\$3{,}000$, … at the ends of years 1, 2, 3, … forever? {Example}
> - The payments are 1,000 times $1, 2, 3, \ldots$, so the endowment is $1{,}000\,(Ia)_{\overline{\infty}|}$.
> - $(Ia)_{\overline{\infty}|} = 1/0.08 + 1/0.08^2 = 12.5 + 156.25 = 168.75$.
> - The endowment is $1{,}000 \times 168.75 = 168{,}750$.
> - The level part alone, $1{,}000/0.08 = 12{,}500$, is under a tenth of it, so almost all the value is in the growth.

## First payment $P$, increasing by $Q$

When the payments are in [[Arithmetic Progression|arithmetic progression]], the first $P$ and each later one $Q$ more than the one before, they split into two annuities. A first payment $P$ rising by $Q$ a period is a level annuity of $P - Q$ plus $Q\,(Ia)_{\overline{n}|}$. So the present value is

> $$\text{PV} = (P - Q)\,a_{\overline{n}|} + Q\,(Ia)_{\overline{n}|}$$

- $a_{\overline{n}|}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.

The mirror image, payments $n, n-1, \ldots, 1$, is the [[Decreasing Annuity|decreasing annuity]] $(Da)_{\overline{n}|}$.

> [!example]- At 6%, what is the present value of $\$500$, $\$600$, …, $\$1{,}200$ paid at the ends of years 1 to 8? {Example}
> - The first payment is $P = 500$ and the increase is $Q = 100$, so the level part is $P - Q = 400$.
> - $a_{\overline{8}|} = 6.209794$, $\ddot{a}_{\overline{8}|} = 6.582381$ and $8v^8 = 5.019299$.
> - $(Ia)_{\overline{8}|} = (6.582381 - 5.019299)/0.06 = 26.051374$.
> - The present value is $400 \times 6.209794 + 100 \times 26.051374 = 2{,}483.92 + 2{,}605.14 = 5{,}089.05$.
