---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:2eee54ca480a022c25b9b59a57ad18fcfa19f6d68e87ae836989657fb77a6eb9
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §54 Macaulay and Modified Durations, PDF p.474, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §55 Redington Immunization and Convexity, PDF p.483, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 149, solutions PDF p.40, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 354, solutions PDF p.94, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §30 Discounted Cash Flow Technique, PDF p.279, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.474-475, 483, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Portfolio.md
---

![[Media/Figures/Portfolio.svg|340]]

A **Portfolio** is a collection of assets held together, such as bonds, stocks or other sets of [[Cash Flow|cash flows]]. At an interest rate $i$, its value is the sum of the present values of its assets.

For assets $k = 1, \ldots, n$ with present values (prices) $P_k(i)$, the value of the portfolio is

> $$P(i) = P_1(i) + P_2(i) + \cdots + P_n(i)$$

The [[Yield Rate|yield rate]] of a portfolio is the rate at which the present value of all its cash flows together equals the price paid for it.

## Duration of a portfolio

When every asset is valued at the same rate, the duration of the portfolio is the average of the assets' durations, each weighted by its share of the portfolio's value. It is

> $$D = \frac{\sum_k P_k(i)\,D_k}{\sum_k P_k(i)}$$

- $D_k$ is the duration of asset $k$, [[Macaulay Duration|Macaulay]] or [[Modified Duration|modified]]. The portfolio's duration is of the same kind.

The amount invested in each asset is its present value, so it is the asset's weight. For a portfolio of zero-coupon bonds, each $D_k$ is the bond's term, so the portfolio's Macaulay duration is the average of the terms weighted by the amounts invested.

> [!example]- What is the Macaulay duration of this portfolio? {Example}
> At one yield rate, $\$2{,}000$ is invested in a bond with Macaulay duration 4, $\$3{,}000$ in one with duration 9 and $\$5{,}000$ in one with duration 12.
>
> > [!answer]-
> > - The portfolio is worth $2{,}000 + 3{,}000 + 5{,}000 = 10{,}000$.
> > - The weighted sum of durations is
> >
> > > $$
> > > \begin{aligned}
> > > &2{,}000 \times 4 + 3{,}000 \times 9 + 5{,}000 \times 12 \\
> > > &= 95{,}000
> > > \end{aligned}
> > > $$
> >
> > - The duration is $95{,}000 / 10{,}000 = 9.5$.

With no asset sold short, the weights lie between 0 and 1, so the portfolio's duration lies between the shortest and the longest of the assets' durations. A target duration needs at least one asset with a longer duration and one with a shorter one.

## Convexity of a portfolio

In the same way, the [[Convexity|convexity]] of a portfolio is the average of the assets' convexities, each weighted by its share of the portfolio's value. It is

> $$\text{Conv} = \frac{\sum_k P_k(i)\,\text{Conv}_k}{\sum_k P_k(i)}$$

- $\text{Conv}_k$ is the convexity of asset $k$, modified or Macaulay.

> [!example]- If the three bonds above have convexities 20, 90 and 160, what is the convexity of the portfolio? {Example}
> - The weighted sum is
>
> > $$
> > \begin{aligned}
> > &2{,}000 \times 20 + 3{,}000 \times 90 + 5{,}000 \times 160 \\
> > &= 1{,}110{,}000
> > \end{aligned}
> > $$
>
> - The convexity is $1{,}110{,}000 / 10{,}000 = 111$.
