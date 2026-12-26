---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:26c9235086bc1e705fb4876ce6b250e2e5115c125b4a1c64637e086b0aabc402
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §53 The Term Structure of Interest Rates and Yield Curves, PDF p.459, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §53 The Term Structure of Interest Rates and Yield Curves, PDF p.462, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 225, questions PDF p.94, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 225, solutions PDF p.56, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 371, questions PDF p.157, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 371, solutions PDF p.98, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 99, solutions PDF p.28, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.459-462, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Spot Rate.md
---

![[Media/Figures/Spot_Rate.svg|340]]

A **Spot Rate** is the annual effective rate of interest for an investment made today and repaid in a single payment at one future time. The $t$-year spot rate $s_t$ is the [[Yield Rate|yield rate]] on a zero-coupon bond bought today and maturing at time $t$.

The present value of a payment $C$ due at time $t$ is

> $$\text{PV} = \frac{C}{(1+s_t)^t}$$

A set of cash flows $C_t$ is valued by discounting each one at the spot rate for its own time, so the present value is

> $$\text{PV} = \sum_t \frac{C_t}{(1+s_t)^t}$$

The spot rates for every term together form the [[Yield Curve|yield curve]]. A [[Bond Price|bond's price]] is this present value of its coupons and redemption value.

> [!example]- With spot rates $s_1 = 3\%$, $s_2 = 4\%$ and $s_3 = 5\%$, what is the price of a $\$1{,}000$ 3-year bond with 6% annual coupons? {Example}
> - The bond pays $60$ at times 1 and 2, and $1{,}060$ at time 3.
> - The present values are $60 / 1.03 = 58.25$, $60 / 1.04^2 = 55.47$ and $1{,}060 / 1.05^3 = 915.67$.
> - The price is $58.25 + 55.47 + 915.67 = 1{,}029.39$.

## Spot rates from zero-coupon bond prices

If $P(t)$ is the price of a zero-coupon bond paying 1 at time $t$, then $P(t) = (1+s_t)^{-t}$, and the spot rate is

> $$s_t = P(t)^{-1/t} - 1$$

> [!example]- A zero-coupon bond paying $\$1$ in 3 years costs $\$0.85$. What is the 3-year spot rate? {Example}
> - $s_3 = 0.85^{-1/3} - 1 = 0.05567$, or $5.567\%$.

## Spot rates from coupon bond prices

Spot rates are found one term at a time from coupon bond prices. The shortest bond gives the first spot rate. Each longer bond's price, less the present value of its earlier payments at the spot rates already found, leaves one unknown spot rate.

> [!example]- What is the 2-year spot rate? {Example}
> The 1-year spot rate is 4%. A 2-year bond with 6% annual coupons sells for $101.50$ per $100$ of face.
>
> > [!answer]-
> > - The time-1 coupon is worth $6 / 1.04 = 5.7692$.
> > - The time-2 payment of $106$ is worth $101.50 - 5.7692 = 95.7308$.
> > - So $(1+s_2)^2 = 106 / 95.7308$, and $s_2 = 5.227\%$.

## Spot rates and forward rates

Investing for $n$ years at the $n$-year spot rate accumulates to the same amount as investing one year at a time at the one-year [[Forward Rate|forward rates]] $f_0, f_1, \ldots, f_{n-1}$. So the accumulation factor is

> $$(1+s_n)^n = (1+f_0)(1+f_1)\cdots(1+f_{n-1})$$

- $f_0 = s_1$.

So $1 + s_n$ is the geometric mean of $1 + f_0, \ldots, 1 + f_{n-1}$.

> [!example]- The one-year forward rates are $f_0 = 4\%$, $f_1 = 5\%$ and $f_2 = 6\%$. What is the 3-year spot rate? {Example}
> - The accumulation factor is
>
> > $$
> > \begin{aligned}
> > (1+s_3)^3 &= 1.04 \times 1.05 \times 1.06 \\
> > &= 1.15752
> > \end{aligned}
> > $$
>
> - $s_3 = 1.15752^{1/3} - 1 = 4.997\%$.
