---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:2883434134e5b9db58a2318c641b3b62081ec488d468a9399c69dd41f9811e0b
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.384-385, p.396, p.411, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions, Q 137, PDF p.37, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Market Value.md
---

![[Media/Figures/Market_Value.svg|340]]

The **Market Value** of a [[Bonds|bond]] on a date is the price it sells for on that date. It is the present value of its remaining [[Coupon|coupons]] and [[Redemption Value|redemption value]] at the [[Yield Rate|yield rate]] a buyer requires then.

Just after the $t$th coupon of an $n$-coupon bond, at a buyer's yield rate $j$ per coupon period, the market value is

> $$Fr\,a_{\overline{n-t}|j} + C\,(1+j)^{-(n-t)}$$

- $n - t$ is the number of coupons left.
- $j$ is the yield rate in the market on that date, which can differ from the yield rate $i$ the bond was bought at.

The [[Book Value|book value]] on the same date uses the original yield rate $i$, so the two differ whenever market yields have moved. A sale price is a market value, and the seller's yield over the time held is found from it.

> [!example]- What is the market value of this bond two years after issue, and what is its book value? {Example}
> A 10-year $\$1{,}000$ bond with 5% annual coupons, redeemed at par, was bought at issue to yield 5%. Two years later, just after the second coupon, the market yield is 6%.
>
> > [!answer]-
> > - Eight coupons of $50$ are left, with $1{,}000$ at the end of year 10.
> > - The market value is $50\,a_{\overline{8}|0.06} + 1{,}000\,(1.06)^{-8} = 310.49 + 627.41 = 937.90$.
> > - The book value uses the purchase yield of 5%, which equals the coupon rate, so it is $1{,}000$.

## Market value of a zero-coupon bond

A zero-coupon bond pays only its redemption value. Its market value $t$ years before maturity, at a buyer's yield $j$, is that payment discounted at $j$ for $t$ years. When the bond was bought with a sum invested to grow at the purchase yield $i$, the payment at maturity is that sum accumulated at $i$ over the full term.

> [!example]- What does this zero-coupon bond sell for after 20 years? {Example}
> An investor pays $\$1{,}000$ for a 30-year zero-coupon bond at a yield of 8% effective. After 20 years the investor sells it to a buyer who requires 10% effective.
>
> > [!answer]-
> > - The bond pays $1{,}000\,(1.08)^{30} = 10{,}062.66$ at the end of year 30.
> > - With 10 years left, the market value is $10{,}062.66\,(1.10)^{-10} = 3{,}879.59$.
> > - Its book value at the 8% purchase yield would be $1{,}000\,(1.08)^{20} = 4{,}660.96$.
