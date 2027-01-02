---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4f1b4b66508e123908b91a1a81ab29f3c383def1273e1074edf5bb2432181483
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 Varying Annuity-Immediate, geometric progression, PDF p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 451, solutions PDF p.118, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 460, solutions PDF p.122, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Finite geometric series for r ≠ 1 (PDF p.9); geometric annuity, future value and perpetuity for i > g (PDF pp.97-100), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
    - "Wikipedia, Geometric series: the infinite series converges when |r| < 1, read 2027-01-02, sha256:1cabd0bc04cd7876feccba5cc830a792dc6a7d9e23ceeb3067f28c3f9b388bfb — https://en.wikipedia.org/wiki/Geometric_series"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Geometric Progression.md
---

![[Media/Figures/Geometric_Progression.svg|340]]

A **Geometric Progression** is a sequence in which each term is the term before it multiplied by the same number, the common ratio. Payments that each grow by a rate $g$ over the one before form a geometric progression with ratio $1 + g$. For a first payment $P$, the $k$th payment is

> $$P(1+g)^{k-1}$$

- $g < 0$ gives payments that decrease.

A payment $k\%$ larger than the one before has $g = k/100$. When the growth rate changes, the payments after the change grow from the last payment before it at the new rate.

> [!example]- A payment of $\$1{,}000$ grows by 3% a year. What is the fifth payment? {Example}
> - The fifth payment follows four increases.
> - It is $1{,}000(1.03)^4 = 1{,}125.51$.

## Sum of a geometric series

The sum of the first $n$ terms of a geometric progression with first term $P$ and common ratio $x \ne 1$ is

> $$P\,\frac{1 - x^n}{1 - x} \quad \text{for } x \ne 1$$

When $-1 < x < 1$, the sum of all the terms is

> $$\frac{P}{1 - x} \quad \text{for } |x| < 1$$

> [!example]- What is $100 + 90 + 81 + 72.9 + 65.61$, and what is the sum when the terms go on forever? {Example}
> - The first term is $P = 100$ and the common ratio is $x = 0.9$.
> - The sum of five terms is $100 \times \frac{1 - 0.9^5}{1 - 0.9} = 409.51$.
> - The sum of all the terms is $100 / (1 - 0.9) = 1{,}000$.

## Annuity with payments in geometric progression

Payments $P, P(1+g), \ldots, P(1+g)^{n-1}$ at the end of each of $n$ periods, at an [[Effective Rate|effective rate]] $i$ per period, are discounted by $v, v^2, \ldots, v^n$. Their present values form a geometric series with ratio $\frac{1+g}{1+i}$, and the present value for $i \ne g$ is

> $$\text{PV} = P\,\frac{1 - \left(\frac{1+g}{1+i}\right)^n}{i - g} \quad \text{for } g \ne i$$

When $g = i$, every payment has present value $\frac{P}{1+i}$, and the present value is $\frac{nP}{1+i}$. A stream of this kind is a [[Geometric Increasing Annuity|geometric increasing annuity]].

> [!example]- At 8%, what is the present value of 30 yearly payments that start at $\$500$ in one year and grow by 5% a year? {Example}
> - The ratio is $\frac{1.05}{1.08}$, and $\left(\frac{1.05}{1.08}\right)^{30} = 0.429503$.
> - The present value is $500 \times \frac{1 - 0.429503}{0.08 - 0.05} = 9{,}508.28$.

## Accumulated value

Multiplying the present value by $(1+i)^n$, the accumulated value at the time of the last payment is

> $$\text{AV} = P\,\frac{(1+i)^n - (1+g)^n}{i - g} \quad \text{for } g \ne i$$

> [!example]- What do the 30 payments above accumulate to at the time of the last payment? {Example}
> - The factors are $(1.08)^{30} = 10.062657$ and $(1.05)^{30} = 4.321942$.
> - The accumulated value is $500 \times \frac{10.062657 - 4.321942}{0.03} = 95{,}678.58$.

## Perpetuity with payments in geometric progression

When $g < i$, a [[Perpetuity|perpetuity-immediate]] whose first payment is $P$ has present value

> $$\text{PV} = \frac{P}{i - g} \quad \text{for } g < i$$

When $g \ge i$, the present value is infinite. A perpetuity-due, with its first payment now, is worth $(1+i)$ times as much, $\frac{P(1+i)}{i - g}$.

> [!example]- At 8%, what is the present value of a perpetuity paying $\$5{,}000$ in one year and growing by 2% a year? {Example}
> - The present value is $\frac{5{,}000}{0.08 - 0.02} = 83{,}333.33$.

> [!trap] Raising the ratio to the payment's number
> The first payment is $P$, with no growth yet, so the $k$th payment has $k - 1$ increases. Taking the fifth payment above as $1{,}000(1.03)^5 = 1{,}159.27$ adds one increase too many.
