---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:3c255eea68107e019c6dda27af57b2717ed1f04a2ff002ee767c0703d8045e4b
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.234-237, 249, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Arithmetic Progression.md
---

![[Media/Figures/Arithmetic_Progression.svg|340]]

An **Arithmetic Progression** is a sequence in which each term differs from the term before it by the same amount, the common difference. For a first term $P$ and common difference $Q$, the $k$th term is

> $$P + (k-1)Q$$

- $Q > 0$ gives an increasing sequence and $Q < 0$ a decreasing one.

When the terms are numbered from 0, term $k$ is $P + kQ$.

The sum of the first $n$ terms is

> $$n\,\frac{P + \bigl(P + (n-1)Q\bigr)}{2}$$

- The fraction is the average of the first and last terms.

> [!example]- Payments of $\$100$, $\$120$, $\$140$ and so on rise to $\$300$. How many payments are there, and what is their total? {Example}
> - The $k$th payment is $100 + 20(k-1)$, which equals $300$ when $k = 11$.
> - The total is $11 \times \frac{100 + 300}{2} = 2{,}200$.

## Annuity with payments in arithmetic progression

Payments $P, P+Q, \ldots, P+(n-1)Q$ at the end of each of $n$ periods, at an [[Effective Rate|effective rate]] $i$ per period, have present value one period before the first payment of

> $$\text{PV} = P\,a_{\overline{n}|} + Q\,\frac{a_{\overline{n}|} - nv^n}{i}$$

- $a_{\overline{n}|} = \frac{1 - v^n}{i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.
- $v = \frac{1}{1+i}$.

The first term values a level payment of $P$ every period. The second values the increases $0, Q, 2Q, \ldots, (n-1)Q$ on top of it. A stream whose increases start later is valued one period before its first payment and then discounted to time 0.

> [!example]- At $i = 6\%$, what is the present value of $\$100$, $\$200$, $\$300$, $\$400$ and $\$500$ paid at the end of years 1 to 5? {Example}
> - Here $P = 100$, $Q = 100$ and $n = 5$, with $a_{\overline{5}|} = 4.212364$ and $5v^5 = 3.736291$.
> - The level part is $100 \times 4.212364 = 421.24$.
> - The increases are worth $100 \times \frac{4.212364 - 3.736291}{0.06} = 793.45$.
> - The present value is $421.24 + 793.45 = 1{,}214.69$.

## Level and increasing parts

Writing the $k$th payment as $(P - Q) + kQ$ splits the stream into a [[Level Annuity|level annuity]] of $P - Q$ and $Q$ times the [[Arithmetic Increasing Annuity|increasing annuity]] $1, 2, \ldots, n$. The present value is

> $$\text{PV} = (P-Q)\,a_{\overline{n}|} + Q\,(Ia)_{\overline{n}|}$$

> $$(Ia)_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - nv^n}{i}$$

- $\ddot{a}_{\overline{n}|} = (1+i)\,a_{\overline{n}|}$ is the present value of an [[Annuity Due|annuity-due]] of 1.

With $P = n$ and $Q = -1$, the payments are $n, n-1, \ldots, 1$, a [[Decreasing Annuity|decreasing annuity]].

> [!example]- At 5%, what is the present value of a lease paying $\$1{,}000$ at the end of year 1 and $\$50$ more each year, for 10 payments? {Example}
> - The $k$th payment is $950 + 50k$, so $P - Q = 950$ and $Q = 50$.
> - The factors are $a_{\overline{10}|} = 7.721735$ and $(Ia)_{\overline{10}|} = 39.373783$.
> - The present value is $950 \times 7.721735 + 50 \times 39.373783 = 9{,}304.34$.

## Accumulated value

Multiplying the present value by $(1+i)^n$, the accumulated value at the time of the last payment is

> $$\text{AV} = P\,s_{\overline{n}|} + Q\,\frac{s_{\overline{n}|} - n}{i}$$

- $s_{\overline{n}|} = \frac{(1+i)^n - 1}{i}$.

Payments $0, Q, \ldots, (n-1)Q$ at times $1, \ldots, n$ accumulate to $Q\,\frac{s_{\overline{n}|} - n}{i}$.

> [!example]- At 4%, what do payments of $\$100$, $\$150$, $\$200$, $\$250$ and $\$300$ at the end of years 1 to 5 accumulate to at time 5? {Example}
> - Here $P = 100$, $Q = 50$, and $s_{\overline{5}|0.04} = 5.416323$.
> - The level part is $100 \times 5.416323 = 541.63$.
> - The increases are worth $50 \times \frac{5.416323 - 5}{0.04} = 520.40$.
> - The accumulated value is $541.63 + 520.40 = 1{,}062.04$.

## Perpetuity with payments in arithmetic progression

With $P > 0$, $Q > 0$ and no last payment, the [[Perpetuity|perpetuity-immediate]] has present value

> $$\text{PV} = \frac{P}{i} + \frac{Q}{i^2}$$

With $P = Q = 1$, the payments are $1, 2, 3, \ldots$, and $(Ia)_{\overline{\infty}|} = \frac{1}{i} + \frac{1}{i^2} = \frac{1+i}{i^2}$.

> [!example]- At 5%, what is the present value of a perpetuity paying $\$1{,}000$ at the end of year 1 and $\$50$ more each year after? {Example}
> - The level part is $1{,}000 / 0.05 = 20{,}000$.
> - The increases are worth $50 / 0.05^2 = 20{,}000$.
> - The present value is $40{,}000$.

> [!trap] Counting the first increase twice
> The first increase comes with the second payment. A level annuity of $P$ plus $Q\,(Ia)_{\overline{n}|}$ adds $Q$ to the first payment too. For the lease above it gives $9{,}690.42$, too much by $50\,a_{\overline{10}|} = 386.09$.
