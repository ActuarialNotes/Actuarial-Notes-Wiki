---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:3b2c5dbc4249c15ae3781b674b3efde676c3245e92bd1fe75528236f92dad8df
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.238-239, 252, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 11, solutions PDF p.6, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 84, solutions PDF p.24, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Geometric Increasing Perpetuity.md
---

A **Geometric Increasing Perpetuity** is a [[Perpetuity|perpetuity]] whose payments grow at a constant rate $g$ per period, so each payment is $(1+g)$ times the one before. With first payment $P$, the $k$th payment is $P(1+g)^{k-1}$. Paid at the end of each period, with the first payment $P$ one period from now, its present value at an effective rate $i$ greater than $g$ is

> $$\text{PV} = \frac{P}{i-g}$$

The present value is the geometric series $Pv + P(1+g)v^2 + \cdots$, with first term $Pv$ and ratio $(1+g)v = \frac{1+g}{1+i}$, where $v = \frac{1}{1+i}$. Its sum, the first term divided by one less the ratio, is $\frac{P}{i-g}$.

It is the limit of the [[Geometric Increasing Annuity|geometric increasing annuity]] as the number of payments $n \to \infty$. When $g < i$ the ratio $\left(\tfrac{1+g}{1+i}\right)^n$ in that annuity's present value goes to zero. When $g \geq i$ the payments grow at least as fast as discounting shrinks them, and the perpetuity has no finite value.

The same formula values a stock whose dividends are expected to grow at a constant rate, with $i$ the rate the investor requires. Payments that rise by a fixed amount rather than a fixed percentage form an [[Perpetuity#Non-level perpetuities|increasing perpetuity]].

> [!example]- An endowment pays $\$5{,}000$ at the end of year 1, rising 2% a year forever. At $i = 6\%$, how much must be endowed today? {Example}
> - The payments form a geometric increasing perpetuity with $P = 5{,}000$ and $g = 0.02$.
> - The present value is $\frac{5{,}000}{0.06 - 0.02} = 125{,}000$.
> - Without the growth the endowment would need only $\frac{5{,}000}{0.06} = 83{,}333.33$.

## Geometric increasing perpetuity-due

Paid at the start of each period, with the first payment $P$ now, each payment comes one period earlier, so the present value is

> $$\text{PV} = \frac{P(1+i)}{i-g}$$

> [!example]- If the endowment's first $\$5{,}000$ is paid today, how much must be endowed at $i = 6\%$? {Example}
> - Each payment is one year earlier, so the present value is $1.06$ times $125{,}000$.
> - The present value is $132{,}500$.

## Payments that decrease geometrically

Payments that fall by $r$ each period have $g = -r$, and each payment is $(1-r)$ times the one before. The present value of the perpetuity-immediate is then

> $$\text{PV} = \frac{P}{i+r}$$

> [!example]- At $i = 5\%$, a perpetuity pays $\$10{,}000$ at the end of year 1, falling 10% a year. What is it worth today? {Example}
> - $g = -0.10$, so the present value is $\frac{10{,}000}{0.05 + 0.10}$.
> - The present value is $66{,}666.67$.

## A growing perpetuity that starts later

When the first growing payment is at time $k + 1$, the formula gives the value at time $k$, one period before that payment. The present value at time 0 is

> $$\text{PV} = v^k\,\frac{P}{i-g}$$

- $P$ is the payment at time $k + 1$.
- $v = \frac{1}{1+i}$.

A stream with a level part followed by a growing part is split into the two, each valued on its own, and the present values are added.

> [!example]- What is this perpetuity worth at $i = 8\%$? {Example}
> A perpetuity-immediate pays $\$100$ at the end of each of years 1 to 3. From year 4 on, each payment is 3% larger than the one before, so the year-4 payment is $\$103$.
>
> > [!answer]-
> > Value the growing part at time 3, one period before its first payment, then discount it to time 0:
> >
> > - At time 3 the growing part is worth $\frac{103}{0.08 - 0.03} = 2{,}060$.
> > - Discounted 3 years, it is worth $2{,}060 \times (1.08)^{-3} = 2{,}060 \times 0.793832 = 1{,}635.29$.
> > - The level part is worth $100\,a_{\overline{3}|0.08} = 100 \times 2.577097 = 257.71$.
> > - The present value is $257.71 + 1{,}635.29 = 1{,}893.00$.

> [!trap] Using the wrong payment in $P/(i-g)$
> $P$ is the first payment of the growing part, one period after the valuation date. In the perpetuity above, the growing part valued at time 3 starts at $\$103$. Using $\$100$ gives $2{,}000$ at time 3 and a present value of $1{,}845.37$ instead of $1{,}893.00$.
