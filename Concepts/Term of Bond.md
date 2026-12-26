---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:33498ef8b95fccad41685fe45abb2847b5e8df5d445ff743d5d6769f5e5741bd
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.380, p.384-385, p.420, p.470, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA, 2017), §5, PDF p.7, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Term of Bond.md
---

![[Media/Figures/Term_of_Bond.svg|340]]

The **Term of Bond** is the length of time from a [[Bonds|bond]]'s issue date to its maturity date, the date of its final payment. For a bond with a term of $N$ years and $m$ [[Coupon|coupons]] a year, the number of coupon periods is

> $$n = Nm$$

The coupon rate and the [[Yield Rate|yield rate]] are put on the same period as the coupons. A semiannual bond uses $r$ and $i$ per half-year, a nominal yield convertible semiannually divided by 2, and $n = 2N$ half-years. For a bond bought or valued after its $k$th coupon, $n - k$ coupons are left.

> [!example]- What are $n$, $r$ and $i$ for this bond, and how many coupons are left after the 15th? {Example}
> A 20-year bond pays 6% coupons semiannually and is bought at a yield of 8% convertible semiannually.
>
> > [!answer]-
> > - There are $n = 20 \times 2 = 40$ coupon periods.
> > - The coupon rate is $r = 6\% / 2 = 3\%$ and the yield rate is $i = 8\% / 2 = 4\%$ per half-year.
> > - After the 15th coupon, $40 - 15 = 25$ coupons are left.

## Term and price

By the [[Bond Price#Premium/discount formula|premium/discount formula]], $P = C + (Fr - Ci)\,a_{\overline{n}|i}$, and $a_{\overline{n}|i}$ grows with $n$. At a fixed yield rate, a longer term raises the price of a bond at a [[Premium|premium]] and lowers the price of a bond at a [[Discount|discount]].

> [!example]- At a yield rate of 8%, what is the price of a $\$1{,}000$ par bond with 6% annual coupons over 5 years, and over 10? {Example}
> - Since $Fr = 60 < Ci = 80$, the bond is at a discount.
> - For 5 years, $1{,}000 + (60 - 80)\,a_{\overline{5}|0.08} = 1{,}000 - 20 \times 3.992710 = 920.15$.
> - For 10 years, $1{,}000 - 20\,a_{\overline{10}|0.08} = 1{,}000 - 20 \times 6.710081 = 865.80$.
> - The longer term gives the lower price.

## Zero-coupon bond

A zero-coupon bond pays one amount, its redemption value $C$, at the end of its term. Its price is $C\,v^n$. With its whole value paid at one time, its [[Macaulay Duration|Macaulay duration]] equals its term, and its Macaulay [[Convexity|convexity]] equals the square of its term.

> [!example]- What are the price, Macaulay duration and Macaulay convexity of a 10-year zero-coupon bond paying $\$1{,}000$, at a yield rate of 4%? {Example}
> - The price is $1{,}000\,(1.04)^{-10} = 675.56$.
> - The one payment is at time 10, so the Macaulay duration is 10 years.
> - The Macaulay convexity is $10^2 = 100$.
