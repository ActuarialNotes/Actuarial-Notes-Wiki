---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7d449b7316e33e42856526d389ae559e86859509793494bffd235622472f603f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Deferred Annuity.md
---

A **Deferred Annuity** is an [[Annuity Immediate|annuity-immediate]] or [[Annuity Due|annuity-due]] whose first payment is delayed by a deferral period of $k$ periods. An annuity-immediate of $n$ payments of 1 deferred $k$ periods pays at times $k + 1, \ldots, k + n$. At an [[Effective Rate|effective rate]] $i$ per period, its present value ${}_{k|}a_{\overline{n}|}$ is

> $${}_{k|}a_{\overline{n}|} = v^k \cdot a_{\overline{n}|}$$

> $${}_{k|}a_{\overline{n}|} = a_{\overline{k+n}|} - a_{\overline{k}|}$$

- $a_{\overline{n}|}$ is the value of the annuity-immediate at time $k$, one period before its first payment.
- $v = (1+i)^{-1}$ discounts the annuity-immediate value back over the $k$-period deferral.

The second form is a full annuity of $k + n$ payments less the $k$ payments withheld during the deferral.

> [!example]- At $i = 5\%$, $\$2{,}000$ is paid at the end of each year for 5 years, the first in 4 years. What is the present value? {Example}
> - The first payment is at time 4, so the annuity is deferred $k = 3$ years.
> - The annuity factor is $a_{\overline{5}|0.05} = 4.329477$, and $v^3 = (1.05)^{-3} = 0.863838$.
> - ${}_{3|}a_{\overline{5}|} = 0.863838 \times 4.329477 = 3.739965$.
> - The present value is $2{,}000 \times 3.739965 = 7{,}479.93$.

## Deferred annuity-due

An annuity-due of $n$ payments of 1 deferred $k$ periods pays at times $k, \ldots, k + n - 1$. Its present value is

> $${}_{k|}\ddot{a}_{\overline{n}|} = v^k \cdot \ddot{a}_{\overline{n}|}$$

- $\ddot{a}_{\overline{n}|}$ is the value of the annuity-due at time $k$, its first payment.

The same payments are an annuity-immediate deferred $k - 1$ periods, so ${}_{k|}\ddot{a}_{\overline{n}|} = {}_{k-1|}a_{\overline{n}|}$.

> [!example]- At $i = 6\%$, four yearly payments of $\$1{,}000$ start 3 years from now. What is their present value? {Example}
> - The first payment is at time 3, so the annuity-due is deferred $k = 3$ years.
> - The annuity factor is $\ddot{a}_{\overline{4}|0.06} = 3.673012$, and $v^3 = (1.06)^{-3} = 0.839619$.
> - The present value is $1{,}000 \times 0.839619 \times 3.673012 = 3{,}083.93$.

## Deferred perpetuity

A [[Perpetuity|perpetuity-immediate]] of 1 per period deferred $k$ periods pays at times $k + 1, k + 2, \ldots$ forever. Its value at time $k$ is $\frac{1}{i}$, so its present value is

> $${}_{k|}a_{\overline{\infty}|} = \frac{v^k}{i}$$

> [!example]- At $i = 4\%$, $\$100$ is paid at the end of each year forever, the first at the end of year 6. What is the present value? {Example}
> - The first payment is at time 6, so the perpetuity is deferred $k = 5$ years.
> - $v^5 = (1.04)^{-5} = 0.821927$.
> - The present value is $100 \times 0.821927 / 0.04 = 2{,}054.82$.

> [!trap] Discounting to the first payment
> The annuity-immediate formula values the payments one period before the first, so the deferral is one less than the time of the first payment. For the $\$2{,}000$ annuity above, discounting $2{,}000\,a_{\overline{5}|}$ by $v^4$ gives $7{,}123.74$ instead of $7{,}479.93$.
