---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:ba31ca238798b75a5f13d65c496fcdaa2fd1c342767abefc00b3a26a968a1073
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 136, solutions PDF p.37, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 43, questions PDF pp.20-21, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 43, solutions PDF p.13, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 42, solutions PDF p.13, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.420-421, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §47, PDF pp.420-421, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Callable Bond.md
---

![[Media/Figures/Callable_Bond.svg|340]]

A **Callable Bond** is a [[Bonds|bond]] that its issuer may redeem before the maturity date, at a stated [[Call Price|call price]] on stated call dates. An issuer may call the bond when interest rates have fallen, to borrow again at a lower rate. The investor does not know when the bond will be redeemed, so the investor assumes the issuer redeems it on the date that is worst for the investor.

To be sure of a [[Yield Rate|yield rate]] of at least $i$ per coupon period, the most an investor can pay is the smallest [[Bond Price|price]] over the possible redemption dates:

> $$P = \min_{m}\left(Fr\,a_{\overline{m}|i} + C_m\,v^m\right)$$

- $m$ runs over every possible redemption date, counted in coupon periods, including the maturity date.
- $C_m$ is the call price at date $m$, and the [[Redemption Value|redemption value]] at maturity.

Given a price instead, the investor's minimum yield is the smallest of the yield rates found by setting the price equal to $Fr\,a_{\overline{m}|i} + C_m\,v^m$ for each redemption date. A call on a coupon date pays that coupon and the call price.

## Call price the same on every date

When the call price is the same on every call date and at maturity, the worst date follows from whether the bond is at a premium or a discount against that price:

- At a [[Premium|premium]], $Fr > Ci$, the price rises as redemption is put off, so the **earliest** call date gives the smallest price. The premium is written off over the fewest coupons.
- At a [[Discount|discount]], $Fr < Ci$, the price falls as redemption is put off, so the **latest** date, maturity, gives the smallest price. The discount is gained as late as possible, and the investor's price is the price of the same [[Non-Callable Bond|non-callable bond]].

> [!example]- What is the most an investor can pay for this bond and be sure of the yield? {Example}
> A 15-year $\$1{,}000$ par bond pays coupons semiannually at an annual coupon rate of 7%. It is callable at par on any coupon date from the end of year 10. The investor wants a yield of at least 5% convertible semiannually.
>
> > [!answer]-
> > - The coupon is $35$ and $i = 2.5\%$, so $Ci = 25 < 35$ and the bond is at a premium.
> > - The earliest call date, 20 half-years away, gives the smallest price.
> > - The price is $1{,}000 + (35 - 25)\,a_{\overline{20}|0.025} = 1{,}155.89$.
> > - Held to maturity, 30 half-years, the price would be $1{,}209.30$, which is larger.

## Call prices that differ between dates

When the call price changes over time, the worst date need not be the earliest or the latest. Each date is priced and the smallest price taken. Within a stretch of dates sharing one call price $K$, the price moves one way, up with $m$ when $Fr > Ki$ and down when $Fr < Ki$, so only the two ends of each stretch need pricing.

> [!example]- What is the most an investor can pay for this bond and be sure of the yield? {Example}
> A $\$100$ par bond pays coupons semiannually at an annual coupon rate of 4% and matures at par in 15 years. It is callable at $109$ from 5 to 9 years after issue and at $104.50$ from 10 to 14 years. The investor wants at least 3% convertible semiannually.
>
> > [!answer]-
> > - The coupon is $2$ and $i = 1.5\%$. Since $2$ is more than $109 \times 0.015$, $104.50 \times 0.015$ and $100 \times 0.015$, the earliest date of each stretch is its worst.
> > - A call at 5 years, after 10 half-years, gives $2\,a_{\overline{10}|0.015} + 109\,v^{10} = 112.37$.
> > - A call at 10 years, after 20 half-years, gives $2\,a_{\overline{20}|0.015} + 104.50\,v^{20} = 111.93$.
> > - Redemption at maturity, after 30 half-years, gives $2\,a_{\overline{30}|0.015} + 100\,v^{30} = 112.01$.
> > - The investor pays at most $111.93$, the price for a call at 10 years.
