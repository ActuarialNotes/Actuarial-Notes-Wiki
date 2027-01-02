---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1ffcca1599e4c8a664744529e4d90d20572b742042ef75ba59baacbec44c45ba
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.384-385, p.396, p.421, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 139, questions PDF p.59, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Hendel, The FM Lecture Notes (Towson University, 2017), P = Fr·a_n + C·vⁿ (PDF p.107), read 2027-01-02, sha256:3d6cde5dc45a1a4d0d378b1c0703ff38c5ed518dbc7c3e287afc7a069e1d9051 — https://tigerweb.towson.edu/rhendel/TheFMLectureNotesofDrHendel.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Redemption Value.md
---

![[Media/Figures/Redemption_Value.svg|340]]

The **Redemption Value** of a [[Bonds|bond]], $C$, is the amount paid to the bondholder on the date the bond is redeemed, together with the last [[Coupon|coupon]]. Unless a question says otherwise, it equals the [[Face Value|face value]] $F$, and the bond is redeemed at par.

At a [[Yield Rate|yield rate]] $i$ per coupon period, with $n$ coupon periods to the redemption date, the present value of the redemption value is

> $$\text{PV of } C = C\,v^n$$

- $v = \frac{1}{1+i}$.

The [[Bond Price|price]] of the bond, or its [[Book Value|book value]] with $n$ coupons left, is this plus the present value of the coupons, $Fr\,a_{\overline{n}|i} + C\,v^n$. The coupon $Fr$ is calculated on the face value, never on $C$. At a fixed yield rate, changing the coupon changes the price only through $Fr\,a_{\overline{n}|i}$, and $C\,v^n$ is unchanged.

> [!example]- What is the price of this bond at a yield rate of 5% effective? {Example}
> A $\$1{,}000$ par bond pays coupons semiannually at an annual coupon rate of 6% and is redeemed at 105% of par at the end of 15 years.
>
> > [!answer]-
> > - The coupon is $1{,}000 \times 0.03 = 30$ per half-year, and $C = 1.05 \times 1{,}000 = 1{,}050$.
> > - The yield per half-year is $i = (1.05)^{1/2} - 1 = 2.4695\%$, over $n = 30$ half-years.
> > - The redemption value is worth $C\,v^{30} = 1{,}050\,(1.05)^{-15} = 505.07$.
> > - The coupons are worth $30\,a_{\overline{30}|i} = 30 \times 21.015643 = 630.47$.
> > - The price is $630.47 + 505.07 = 1{,}135.54$.

## Redeemed at a premium or a discount

A bond with $C > F$ is redeemable at a premium, and one with $C < F$ at a discount. This compares $C$ with $F$. Whether the bond is *bought* at a [[Premium|premium]] or a [[Discount|discount]] compares the price $P$ with $C$. The bond in the example is redeemable at a premium, and it is also bought at a premium of $85.54$, because $P > C$.

A [[Callable Bond|callable bond]] can be redeemed before maturity. Its redemption value on a call date is the [[Call Price|call price]] for that date.
