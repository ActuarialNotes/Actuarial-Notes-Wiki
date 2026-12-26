---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:ebcc6a03df1d14e369207d94e5294c00ef9ce9ed186d3915b3a0959a2bf9d8cb
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.384-385, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.19, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.384-386 (basic and premium/discount formulas), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.396-397 (premium, discount, book value, amortization of premium, accumulation of discount), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/Bond Price.md
---

![[Media/Figures/Bond_Price.svg|340]]

The **Bond Price** is the [[Present Value|present value]] of a [[Bonds|bond]]'s future [[Coupon|coupons]] and its [[Redemption Value|redemption value]], discounted at the investor's [[Yield Rate|yield rate]].

For a bond with face amount $F$, coupon rate $r$ per coupon period, redemption value $C$ and $n$ coupon periods left, the price at a yield rate $i$ per coupon period is

> $$P = Fr\,a_{\overline{n}|i} + C\,v^n$$

- $Fr$ is the coupon paid at the end of each period.
- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.
- $v = \frac{1}{1+i}$ is the discount factor.
- Unless a question says otherwise, $C = F$, and the bond is said to be redeemed at par.

The coupon rate and the yield rate are per coupon period. A nominal yield convertible semiannually is divided by 2 to give the yield per half-year, and $n$ counts half-years.

Setting the price equal to a given price and solving gives an unknown coupon rate, redemption value or yield rate. A yield rate found this way is solved numerically.

> [!example]- What is the price of a $\$1{,}000$ 10-year bond paying 8% coupons semiannually, at a yield of 6% convertible semiannually? {Example}
> - The coupon is $Fr = 1{,}000 \times 0.04 = 40$ per half-year.
> - The yield per half-year is $i = 0.03$, and there are $n = 20$ half-years.
> - The annuity factor is $a_{\overline{20}|0.03} = 14.877475$, and $v^{20} = (1.03)^{-20} = 0.553676$.
> - The price is $40 \times 14.877475 + 1{,}000 \times 0.553676 = 1{,}148.77$.

## Premium/discount formula

Writing the coupon as $Fr = Cg$, where $g = Fr/C$ is the modified coupon rate, the price is also

> $$P = C + (Fr - Ci)\,a_{\overline{n}|i}$$

- $Fr - Ci$ is the amount by which each coupon exceeds the interest $Ci$ earned on the redemption value.

The bond sells at a [[Premium|premium]], $P > C$, when $Fr > Ci$, which is when $g > i$. It sells at a [[Discount|discount]], $P < C$, when $g < i$. It sells at par, $P = C$, when $g = i$, so a bond redeemed at par and bought at par has a yield rate equal to its coupon rate.

> [!example]- A $\$1{,}000$ 5-year bond pays annual coupons at 4% and is redeemed at par. What is its price at a yield rate of 6%? {Example}
> - The coupon is $Fr = 40$, and the interest on the redemption value at the yield rate is $Ci = 60$.
> - The annuity factor is $a_{\overline{5}|0.06} = 4.212364$.
> - The price is $1{,}000 + (40 - 60) \times 4.212364 = 915.75$.
> - The bond sells at a discount of $84.25$, because its coupon rate is below the yield rate.

> [!trap] Using annual rates with semiannual periods
> Every rate in the price must be per coupon period. For the 10-year bond above, using 8% coupons and a 6% yield over 10 annual periods prices a different bond, at $1{,}147.20$ instead of $1{,}148.77$.
