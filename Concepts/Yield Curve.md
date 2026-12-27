---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:39231dc6c12ac6a38b8aed5bc730eed4b112f5ba1fd711651038a1ab7c413f71
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.459-462, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 371, solutions PDF p.98, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.459-460, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Yield Curve.md
---

![[Media/Figures/Yield_Curve.svg|340]]

A **Yield Curve** is the graph of the [[Spot Rate|spot rates]] $s_t$ against their terms $t$. It shows the term structure of interest rates, the way interest rates depend on the length of the investment, at one date.

Its shape is described by how the spot rates change with the term:

- An **upward-sloping** curve has long-term rates above short-term rates. It is the usual shape, and it is read as the market expecting interest rates to rise.
- An **inverted** curve has short-term rates above long-term rates.
- A **flat** curve has the same spot rate at every term. One rate then discounts every cash flow.

With a yield curve, each cash flow is discounted at the spot rate for its own time, $\sum_t C_t\,(1+s_t)^{-t}$. The level yield rate that gives the same present value is a single rate standing in for the whole curve for that set of cash flows. The [[Forward Rate|forward rates]] are implied by the curve too.

> [!example]- What is the present value of $\$1{,}000$ a year for 3 years, and what level yield rate gives the same value? {Example}
> The yield curve has $s_1 = 3\%$, $s_2 = 4\%$ and $s_3 = 4.5\%$.
>
> > [!answer]-
> > - Each payment is discounted at its own spot rate: $1{,}000 / 1.03 = 970.87$, $1{,}000 / 1.04^2 = 924.56$ and $1{,}000 / 1.045^3 = 876.30$.
> > - The present value is $970.87 + 924.56 + 876.30$, which is $2{,}771.73$.
> > - The level yield rate $i$ solves $1{,}000\,a_{\overline{3}\vert i} = 2{,}771.73$.
> > - Solved numerically, $i = 4.064\%$.

If the prices of zero-coupon bonds of every term imply the same annual rate, the yield curve is flat.

> [!example]- Zero-coupon bonds paying 1 at times 1, 2 and 3 cost $0.95238$, $0.90703$ and $0.86384$. What shape is the yield curve? {Example}
> - The spot rates are $s_t = P(t)^{-1/t} - 1$.
> - $s_1 = 0.95238^{-1} - 1 = 5.00\%$, $s_2 = 0.90703^{-1/2} - 1 = 5.00\%$ and $s_3 = 0.86384^{-1/3} - 1 = 5.00\%$.
> - Every term has the same spot rate, so the curve is flat at 5%.
