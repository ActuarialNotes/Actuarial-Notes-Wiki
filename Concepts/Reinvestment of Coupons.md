---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:5a4245eeba49e3c644b030ab400b47732387bff81d2238cd35930621c0ff73b6
  sources:
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 427, questions PDF p.181, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 427, solutions PDF p.111, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §32, PDF pp.292-295; §46, PDF p.417, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Reinvestment of Coupons.md
---

![[Media/Figures/Reinvestment_of_Coupons.svg|340]]

**Reinvestment of Coupons** is the investing of each [[Coupon|coupon]] of a [[Bonds|bond]], as it is paid, at a reinvestment rate $j$ that can differ from the bond's [[Yield Rate|yield rate]] $i$. Held to the end of its $n$ coupon periods, the bond then gives an [[Accumulated Value|accumulated value]] of

> $$\text{AV} = Fr\,s_{\overline{n}|j} + C$$

- $s_{\overline{n}|j}$ is the accumulated value of an annuity-immediate of 1 for $n$ periods at rate $j$.
- $C$ is the [[Redemption Value|redemption value]], paid with the last coupon.

When $j = i$, the accumulated value is $P\,(1+i)^n$. When $j < i$ it is less, and when $j > i$ it is more.

The yield rate $k$ per period over the term, allowing for reinvestment, is the rate at which the price accumulates to that value:

> $$P\,(1+k)^n = Fr\,s_{\overline{n}|j} + C$$

> [!example]- What is the yield over the term, allowing for reinvestment, on this bond? {Example}
> A 10-year $\$100$ par bond pays coupons semiannually at an annual coupon rate of 8% and sells for $90$. The coupons can be reinvested at only 6% convertible semiannually.
>
> > [!answer]-
> > - Per half-year the coupon is $4$, $n = 20$ and $j = 3\%$.
> > - The accumulated value is $4\,s_{\overline{20}|0.03} + 100 = 4 \times 26.870374 + 100 = 207.48$.
> > - So $(1+k)^{20} = 207.48 / 90 = 2.30535$, and $k = 4.265\%$ per half-year.
> > - The yield is $8.53\%$ convertible semiannually.
> > - The bond's yield rate at the price of $90$ is $9.58\%$ convertible semiannually, which assumes the coupons earn that same rate.

## Reinvestment of other cash flows

Any payments received before the end of a term are handled the same way. Each is accumulated at the reinvestment rate to the end of the term, and the accumulated values are added. A level payment $K$ at the end of each of 3 years, reinvested at $j$, accumulates to $K\,[(1+j)^2 + (1+j) + 1]$. For a loan, the lender's yield over the term is the rate at which the amount lent accumulates to the reinvested payments. The rate that values the payments and the rate they are reinvested at are different rates.

> [!example]- What is the lender's yield on this loan over the 6 years? {Example}
> A loan of $\$3{,}000$ at 7.5% effective is repaid by level payments at the end of each year for 6 years. The lender can reinvest each payment at only 6% effective.
>
> > [!answer]-
> > - The payment is $K = 3{,}000 / a_{\overline{6}|0.075} = 639.13$.
> > - Reinvested at 6%, the payments accumulate to $639.13\,s_{\overline{6}|0.06} = 639.13 \times 6.975319 = 4{,}458.17$.
> > - The yield solves $3{,}000\,(1+k)^6 = 4{,}458.17$, so $k = (4{,}458.17 / 3{,}000)^{1/6} - 1 = 6.82\%$.

## Assets reinvested against a liability

When a bond is held to meet a liability due at the end of its term, the profit is the accumulated value of the bond's coupons and redemption value less the liability. If reinvestment rates fall below the rate assumed, the coupons accumulate to less and the position shows a loss. If they rise above it, the position shows a gain. This is [[Reinvestment Risk|reinvestment risk]].
