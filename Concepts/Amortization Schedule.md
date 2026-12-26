---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:f6051e6893f4c710b15ec3b70e728374517ed9b10471e303bb437b9d38a5f7e1
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 3 Loans (15-25%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §38 Amortization Schedules, PDF p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.371-372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Amortization Schedule.md
---

An **Amortization Schedule** is a table that divides each payment of an [[Amortization|amortized]] [[Loans|loan]] into [[Interest|interest]] and principal repaid, and shows the [[Outstanding Balance|outstanding balance]] after each payment.

For a loan of $L$ at rate $i$ per period, with payment $K_t$ at time $t$ and $\text{OB}_0 = L$, the row for payment $t$ is

> $$I_t = i\,\text{OB}_{t-1}$$

> $$\text{PR}_t = K_t - I_t$$

> $$\text{OB}_t = \text{OB}_{t-1} - \text{PR}_t$$

- $I_t$ is the interest in payment $t$, charged on the balance at the start of the period.
- $\text{PR}_t$ is the principal repaid by payment $t$.

The principal repaid over the whole loan adds up to $L$. The total interest is the total of the payments less $L$.

> [!example]- What is the amortization schedule of a $\$3{,}000$ loan repaid by 3 level annual payments at $i = 10\%$? {Example}
> - The payment is $K = 3{,}000 / a_{\overline{3}|0.10} = 3{,}000 / 2.486852 = 1{,}206.34$.
> - Each row charges 10% of the previous balance as interest, and the rest of the payment repays principal:
>
> | $t$ | Payment | Interest | Principal repaid | Outstanding balance |
> | ---: | ---: | ---: | ---: | ---: |
> | 0 | | | | 3,000.00 |
> | 1 | 1,206.34 | 300.00 | 906.34 | 2,093.66 |
> | 2 | 1,206.34 | 209.37 | 996.98 | 1,096.68 |
> | 3 | 1,206.34 | 109.67 | 1,096.68 | 0.00 |
>
> - The interest column falls and the principal column rises.

## Principal repaid with level payments

With a level payment $K$ for $n$ periods, the principal repaid by payment $t$ is

> $$\text{PR}_t = K\,v^{\,n-t+1}$$

- $v = \frac{1}{1+i}$.

Each principal repaid is therefore $1+i$ times the one before it. For any payments $t$ and $t + m$, the principal repaid is

> $$\text{PR}_{t+m} = \text{PR}_t\,(1+i)^m$$

> [!example]- A loan is repaid by level annual payments at $i = 5\%$. The 3rd payment repays $\$400$ of principal. How much principal does the 8th payment repay? {Example}
> - The 8th payment is $m = 5$ payments after the 3rd.
> - The principal repaid is $400 \times (1.05)^5 = 510.51$.

## Bond amortization schedules

A [[Bond Amortization|bond amortization schedule]] has the same shape. Each [[Coupon|coupon]] is divided into interest earned at the [[Yield Rate|yield rate]] on the [[Book Value|book value]] and a principal adjustment, which is the [[Amortization of Premium|amortization of premium]] or the [[Accumulation of Discount|accumulation of discount]]. With level coupons, each principal adjustment is $1+i$ times the one before it, at the yield rate $i$ per coupon period. The ratio of two successive changes in book value is therefore $1+i$.
