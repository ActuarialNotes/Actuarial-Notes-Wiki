---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e474f61fa97c5729fb137c21b57a943663d04174d6ba27535bcd42bf5de7cc57
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.420, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 40, solutions PDF p.12, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 136, solutions PDF p.37, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §47, PDF pp.420-421, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions, Q136: price to a call at time 16, 100·a_16|0.05 + 1000(1.05)^−16 = 1542 (PDF p.37), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Call Price.md
---

![[Media/Figures/Call_Price.svg|340]]

The **Call Price** of a [[Callable Bond|callable bond]] is the amount its issuer pays to redeem the bond on a call date, before the maturity date. It is often the [[Face Value|face value]], and the amount by which it exceeds the face value is the [[Call Premium|call premium]].

A bond called on a coupon date pays that coupon and the call price. Priced to a call after $m$ coupon periods, at a [[Yield Rate|yield rate]] $i$ per period, the bond's price is

> $$
> \begin{aligned}
> & \text{Bond price if called at } m \\
> & \quad = Fr\,a_{\overline{m}|i} + C_m\,v^m \\
> & \text{where } C_m \text{ is the call price}
> \end{aligned}
> $$

- The call price $C_m$ takes the place of the [[Redemption Value|redemption value]] in the [[Bond Price|price]].
- $m$ is the time to the call date in years times the number of coupons a year.

> [!example]- A $\$1{,}000$ bond with 8% annual coupons can be called in 3 years at $1{,}050$. What is its price to that call at a yield of 6%? {Example}
> - The bond pays three coupons of $80$ and the call price of $1{,}050$ with the third.
> - The coupons are worth $80\,a_{\overline{3}|0.06} = 80 \times 2.673012 = 213.84$.
> - The call price is worth $1{,}050\,(1.06)^{-3} = 881.60$.
> - The price is $213.84 + 881.60 = 1{,}095.44$.

## Yield when the bond is called

A price is often set by assuming one call date and call price. If the bond is called on another date, or at another call price, the yield the investor earns is found from the payments actually received. The price is set equal to the present value of the coupons paid and the call price, and solved for the yield rate.

> [!example]- What yield does the investor earn if this bond is called one year after purchase? {Example}
> The bond above is bought for $1{,}095.44$. Instead of the call in 3 years, it is called just after the first coupon for $1{,}060$.
>
> > [!answer]-
> > - The investor receives the coupon of $80$ and the call price of $1{,}060$ at the end of year 1.
> > - The yield $j$ solves $1{,}095.44\,(1 + j) = 80 + 1{,}060 = 1{,}140$.
> > - So $1 + j = 1{,}140 / 1{,}095.44 = 1.040678$, and the yield is $4.07\%$.
