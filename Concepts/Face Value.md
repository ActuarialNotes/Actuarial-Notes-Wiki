---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9ab9c6a3379d3c5e5c08d7255fd7fba91b08a53c79cef477f92e42a47183d31f
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.380, p.384, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions, Q50: coupon 190 = 5,000 × 0.038, n = 14 (PDF p.15), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Face Value.md
---

![[Media/Figures/Face_Value.svg|340]]

The **Face Value** of a [[Bonds|bond]], $F$, also called its par value or face amount, is the amount printed on the bond that the issuer agrees to repay by the maturity date. It is the amount on which the [[Coupon|coupons]] are calculated. At a [[Coupon Rate|coupon rate]] $r$ per coupon period, each coupon is

> $$\text{Coupon} = Fr$$

- $r$ is the annual coupon rate divided by the number of coupons a year.

Unless a question says otherwise, the [[Redemption Value|redemption value]] $C$ equals the face value, and the bond is said to be redeemed at par. A bond with $C = F$ pays $Fr$ at the end of each period and $F + Fr$ at maturity. At a fixed coupon rate, doubling the face value doubles every coupon and the redemption value.

> [!example]- A $\$5{,}000$ bond pays coupons semiannually at an annual coupon rate of 4%. What is each coupon? {Example}
> - The coupon rate per half-year is $r = 4\% / 2 = 2\%$.
> - Each coupon is $Fr = 5{,}000 \times 0.02 = 100$.

## Face value, redemption value and price

The face value sets the coupons, and the redemption value sets what is repaid. Whether a bond is bought at a [[Premium|premium]] or a [[Discount|discount]] depends only on its price $P$ against its redemption value $C$, never on $P$ against $F$. When $C \ne F$, the coupon is compared with the interest on $C$ through the modified coupon rate $g = Fr/C$, so that $Cg = Fr$, and the bond sells at a premium when $g$ exceeds the yield rate.

> [!example]- Is this bond bought at a premium or a discount? {Example}
> A 10-year bond with face value $\$1{,}000$ pays annual coupons at 5% and is redeemed at $1{,}100$. It is bought at a yield rate of 5%.
>
> > [!answer]-
> > - The coupon is $Fr = 1{,}000 \times 0.05 = 50$, and $g = 50 / 1{,}100 = 4.545\%$.
> > - The price is $50\,a_{\overline{10}|0.05} + 1{,}100\,v^{10} = 1{,}061.39$.
> > - The price is above the face value but below $C = 1{,}100$, so the bond is bought at a discount of $38.61$, as $g < 5\%$ says.
