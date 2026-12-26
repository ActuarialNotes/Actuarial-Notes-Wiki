---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:9a947eaa3280a9a6c07329b1bb7a5fca9b0ff0e635392cb92dd07c7380e79f05
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a)-b), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §42 Types of Bonds, PDF p.380, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §43 The Various Pricing Formulas of a Bond, PDF p.384, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 40, questions PDF p.19, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 40, solutions PDF p.12, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coupon.md
---

![[Media/Figures/Coupon.svg|340]]

A **Coupon** is a periodic payment of interest that a [[Bonds|bond]]'s issuer makes to the bondholder before the bond is redeemed. For a bond with face amount $F$ and [[Coupon Rate|coupon rate]] $r$ per coupon period, the coupon is

> $$Fr$$

- $r$ is the annual coupon rate divided by the number of coupons a year, since rates are annual unless a question says otherwise.

The coupon is calculated on the [[Face Value|face amount]], never on the [[Redemption Value|redemption value]] or the price. At a fixed coupon rate it is proportional to the face amount. The coupon is paid at the end of every period, whatever the yield rate, and the last coupon is paid together with the redemption value $C$, so the final payment is $Fr + C$.

> [!example]- A $\$5{,}000$ bond pays coupons semiannually at an annual coupon rate of 6%. What is each coupon? {Example}
> - The coupon rate per half-year is $r = 6\% / 2 = 3\%$.
> - Each coupon is $Fr = 5{,}000 \times 0.03 = 150$.

## Coupons as an annuity

The $n$ coupons are a level [[Annuity Immediate|annuity-immediate]]. At a [[Yield Rate|yield rate]] $i$ per coupon period, their present value is

> $$Fr\,a_{\overline{n}|i}$$

- The yield rate is per coupon period too. A yield rate convertible semiannually is divided by 2, and $n$ counts half-years.

Adding the present value of the redemption value, $C\,v^n$, gives the [[Bond Price|price]].

## Solving for an unknown coupon

When the price, yield rate and redemption value are given, setting the price equal to $Fr\,a_{\overline{n}|i} + C\,v^n$ and solving gives the coupon $Fr$, and dividing by $F$ gives the coupon rate.

> [!example]- What is this bond's coupon rate? {Example}
> A 10-year $\$5{,}000$ par bond with semiannual coupons is redeemed at par. It sells for $4{,}320.48$ at a yield of 8% convertible semiannually.
>
> > [!answer]-
> > - The yield is $i = 4\%$ per half-year over $n = 20$ half-years, and $5{,}000\,v^{20} = 2{,}281.94$.
> > - The coupons are worth $4{,}320.48 - 2{,}281.94 = 2{,}038.54$.
> > - With $a_{\overline{20}|0.04} = 13.590326$, the coupon is $Fr = 2{,}038.54 / 13.590326 = 150.00$.
> > - The coupon rate is $150 / 5{,}000 = 3\%$ per half-year, which is 6% convertible semiannually.
