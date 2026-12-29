---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-27
  last_checked_by: agent:validate-v1
  content_hash: sha256:082675d8dfb6332692a6c53007e3fd50775e8a18bf798e469f5ff014780102fc
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 Varying Annuity-Immediate, arithmetic progression, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §16 Example 16.5, PDF p.160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §17 Deferred annuity, PDF p.168-169, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §22 rate at the payment frequency, PDF p.206, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §23 annuities payable less frequently than interest is convertible, PDF p.210, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §27 Example 27.5, PDF p.252, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §28 varying m-thly annuities, PDF p.259, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §26 Varying Annuity-Immediate, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §17 Deferred Annuity, PDF p.168, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §22-24 annuities payable at a different frequency, PDF p.206-207, 210-211, 218, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §28, PDF p.259, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §17 values before the first and after the last payment, PDF p.168-169, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Non-level Annuities.md
---

![[Media/Figures/Non-level_Annuities.svg|340]]

**Non-level Annuities** are annuities whose payments are not all the same amount. Any non-level cash flow stream can be valued by discounting each payment individually: at an effective rate $i$ per period, the [[Present Value|present value]] of a payment $C_t$ at each time $t$ is

> $$\text{PV} = \sum_{t} C_t\,v^t$$

- $v = \frac{1}{1+i}$.
- The sum runs over every time $t$ at which a payment is made.

Payments that change by the same amount each period form an [[Arithmetic Increasing Annuity|arithmetic increasing annuity]] or a [[Decreasing Annuity|decreasing annuity]]. Payments that change by the same percentage form a [[Geometric Increasing Annuity|geometric increasing annuity]]. Each has a formula in place of the sum.

> [!example]- At 4%, what is the present value of $\$500$ at the end of year 1, $\$200$ at the end of year 2 and $\$800$ at the end of year 3? {Example}
> - The payments discount to $500v = 480.77$, $200v^2 = 184.91$ and $800v^3 = 711.20$.
> - The present value is $480.77 + 184.91 + 711.20 = 1{,}376.88$.

## Splitting a stream into standard pieces

Value a non-level stream by splitting it into standard pieces (level, arithmetic increasing or decreasing, geometric, perpetuity), each valued one period before its own first payment (or as an annuity-due at its first payment), then discounted to time 0 and summed. A piece valued at time $k$ is worth, at time 0,

> $$\text{PV} = v^k\,V_k$$

- $V_k$ is the piece's value at time $k$.

If the valuation date comes after the time at which a piece is valued, accumulate the piece's value over the periods between instead of discounting it.

> [!example]- At 6%, what is the present value of $\$100$ at the end of each of years 1 to 5 and $\$150$ at the end of each year after that, forever? {Example}
> - The first piece is a level annuity worth $100\,a_{\overline{5}|} = 100 \times 4.212364 = 421.24$.
> - The second piece is a [[Perpetuity|perpetuity]] whose first payment is at time 6. One period before it, at time 5, it is worth $150/0.06 = 2{,}500$.
> - Discounted to time 0, the perpetuity is worth $2{,}500\,v^5 = 2{,}500 \times 0.747258 = 1{,}868.15$.
> - The present value is $421.24 + 1{,}868.15 = 2{,}289.38$.

## Layers of level annuities

Overlapping level layers also work: a step up from $P$ to $2P$ after $k$ periods is $P$ over the whole term plus a deferred $P$ over the later payments, valued as

> $$\text{PV} = P\,a_{\overline{n}|} + P\,v^k a_{\overline{n-k}|}$$

- $a_{\overline{n}|}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.
- The second layer is a [[Deferred Annuity|deferred annuity]]: it is worth $P\,a_{\overline{n-k}|}$ at time $k$.

A step of any other size is a layer of that size.

> [!example]- At 5%, what is the present value of $\$100$ at the end of each of years 1 to 10, with $\$50$ more in each of the last 3 years? {Example}
> - The first layer is $100\,a_{\overline{10}|} = 100 \times 7.721735 = 772.17$.
> - The second layer pays 50 at times 8, 9 and 10. At time 7 it is worth $50\,a_{\overline{3}|} = 136.16$.
> - Discounted to time 0, the second layer is worth $136.16\,v^7 = 136.16 \times 0.710681 = 96.77$.
> - The present value is $772.17 + 96.77 = 868.94$.

## Payments that repeat in a cycle

A stream whose payments repeat in a cycle of $k$ periods splits into $k$ streams, each paying once every $k$ periods and valued at the $k$-period effective rate $(1+i)^k - 1$, then discounted from its own start. For a perpetuity paying $C_1, C_2, \ldots, C_k$ at times $1, 2, \ldots, k$ and again in every later cycle, adding the $k$ streams gives

> $$\text{PV} = \frac{C_1 v + C_2 v^2 + \cdots + C_k v^k}{1 - v^k}$$

> [!example]- At 5%, what is a perpetuity worth that pays $\$100$, $\$200$, $\$300$ at times 1, 2, 3 and repeats every 3 years? {Example}
> - One cycle is worth $100v + 200v^2 + 300v^3 = 535.795$ at time 0.
> - $1 - v^3 = 0.136162$.
> - The present value is $535.795/0.136162 = 3{,}934.97$.

## Payments that change once a year

When payments are level within each year but change from year to year, value each year's payments as one amount at the start or end of that year at the per-payment-period rate, then value those yearly amounts as an annual stream at the annual effective rate. For $m$ payments of $K_t$ at the start of each $\frac{1}{m}$ of year $t$, the amount at the start of year $t$ is

> $$Y_t = K_t\,\ddot{a}_{\overline{m}|j}$$

- $j = (1+i)^{1/m} - 1$ is the effective rate per [[Payment Period|payment period]].
- $\ddot{a}_{\overline{m}|j}$ is the present value of an [[Annuity Due|annuity-due]] of 1 for $m$ periods at rate $j$.

The yearly amounts follow the payments' pattern: a $g\%$ change in the payments changes each yearly amount by the same $g\%$, so the annual stream is level, arithmetic or geometric as the payments are.

> [!example]- What is the present value of this 10-year stream of monthly payments? {Example}
> Payments are made at the start of each month for 10 years. Each month of year 1 pays $\$100$, and each year's monthly payment is 5% more than the year before. The effective annual rate is 6%.
>
> > [!answer]-
> > - The monthly rate is $j = 1.06^{1/12} - 1 = 0.0048676$, and $\ddot{a}_{\overline{12}|j} = 11.685404$.
> > - Year 1's payments are worth $Y_1 = 100 \times 11.685404 = 1{,}168.54$ at the start of year 1.
> > - The yearly amounts grow 5% a year and are paid at the start of each year, a geometric annuity-due at 6%.
> > - The present value is $1{,}168.54 \times \dfrac{1 - (1.05/1.06)^{10}}{1 - 1.05/1.06} = 11{,}201.60$.

> [!trap] Valuing a later piece at its first payment
> An annuity-immediate formula gives a piece's value one period before its first payment. The perpetuity of $\$150$ starting at time 6 is worth $2{,}500$ at time 5, so it is discounted by $v^5$. Discounting by $v^6$ gives $1{,}762.40$ instead of $1{,}868.15$.
