---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:14a772cef6137083ec5f67ebb818717788c9ffff124e62d2917229a9ad4dd242
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 421, questions PDF pp.178-179, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 139, questions PDF p.59, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 139, solutions PDF p.38, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.384, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.384-386 (basic and premium/discount formulas), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.396-397 (premium, discount, book value, amortization of premium, accumulation of discount), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Premium.md
---

A **Premium** is the amount $P - C$ by which a [[Bonds|bond]]'s price $P$ exceeds its [[Redemption Value|redemption value]] $C$. A bond with $P > C$ is bought at a premium.

For a bond with [[Face Value|face value]] $F$, coupon rate $r$ per period, yield rate $i$ per period and $n$ coupons left, the premium is

> $$P - C = (Fr - Ci)\,a_{\overline{n}|i}$$

- $Fr$ is the coupon.
- $a_{\overline{n}|i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 per period for $n$ periods at rate $i$.

The premium is positive exactly when $Fr > Ci$. This is when the **modified coupon rate** $g = Fr/C$ is above the yield rate. In terms of $g$, the premium is

> $$P - C = C(g - i)\,a_{\overline{n}|i}$$

Unless a question says otherwise, the redemption value equals the face value. With $C = F$, $g$ is the coupon rate, so a bond whose coupon rate is above its yield rate sells above par. Whether a bond is bought at a premium depends only on its price and its redemption value.

The premium is written off through the [[Amortization of Premium|amortization of premium]], as the [[Book Value|book value]] falls to $C$ at redemption. The opposite case, a price below the redemption value, is a bond bought at a [[Discount|discount]].

> [!example]- A $\$1{,}000$ bond redeemable at par pays 7% annual coupons and is priced to yield 5% for 10 years. What is its premium? {Example}
> - Here $C = F = 1{,}000$, so $g$ equals the 7% coupon rate, which is above the 5% yield.
> - At 5%, $a_{\overline{10}|} = 7.721735$.
> - The premium is $P - C = (70 - 50) \times 7.721735 = 154.43$.
> - The price is $P = 1{,}000 + 154.43 = 1{,}154.43$.

> [!example]- What is this bond's price, and is it bought at a premium or a discount? {Example}
> A 10-year bond with face value $1{,}000$ and 5% annual coupons will be redeemed for $950$. It is bought to yield 5.2% annually.
>
> > [!answer]-
> > - The coupon is $Fr = 50$ and $Ci = 950 \times 0.052 = 49.40$.
> > - The modified coupon rate is $g = 50/950 = 5.263\%$, above the 5.2% yield, so the bond is bought at a premium.
> > - At 5.2%, $a_{\overline{10}|} = 7.6473$.
> > - The premium is $P - C = (50 - 49.40) \times 7.6473 = 4.59$.
> > - The price is $P = 950 + 4.59 = 954.59$.
> > - The price is below the $1{,}000$ face value, yet the bond is bought at a premium of $4.59$, because it is redeemed for only $950$.

> [!trap] Comparing the price with the face value
> When $C \neq F$, a premium is judged against the redemption value. Compare the price with $C$ and the yield with $g$, not with $F$ and $r$. The bond above costs $954.59$, less than its face value, and is still bought at a premium.
