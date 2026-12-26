---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:0a7ff64edf16bcb086a58f308bb2b9073c0adf8000049eeeba089eb027dbf378
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a)-b), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §43 The Various Pricing Formulas of a Bond, PDF p.384-385, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 40, questions PDF p.19, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coupon Rate.md
---

![[Media/Figures/Coupon_Rate.svg|340]]

The **Coupon Rate** of a [[Bonds|bond]] is the rate that, applied to its [[Face Value|face amount]] $F$, gives each [[Coupon|coupon]]. The coupon rate per coupon period, $r$, is

> $$r = \frac{Fr}{F}$$

- $Fr$ is the coupon paid each period.

A coupon rate is quoted as an annual rate unless a question says otherwise. The rate per period is the annual rate divided by the number of coupons a year, so a 7% coupon rate paid semiannually is $r = 3.5\%$. The coupon rate is fixed by the bond's terms. The [[Yield Rate|yield rate]] depends on the price paid.

> [!example]- A $\$1{,}000$ bond pays annual coupons of $45$. What is its coupon rate? {Example}
> - The coupons are annual, so the coupon rate per period is the annual coupon rate.
> - The coupon rate is $r = 45 / 1{,}000 = 4.5\%$.

## Coupon rate and yield rate

For a bond redeemed at par, $C = F$, comparing the coupon rate with the yield rate $i$ per period tells how the price compares with par. By the [[Bond Price#Premium/discount formula|premium/discount formula]]:

- $r > i$: the bond sells at a [[Premium|premium]], above par.
- $r < i$: it sells at a [[Discount|discount]], below par.
- $r = i$: it sells at par. A bond redeemed at par and bought at par has a yield rate equal to its coupon rate.

> [!example]- Does a 10-year bond with 4.5% annual coupons, redeemed at par, sell at a premium or a discount at a yield rate of 5%? {Example}
> - The coupon rate, 4.5%, is below the yield rate, 5%, so the bond sells at a discount.
> - For a face value of $\$1{,}000$, the price is $1{,}000 + (45 - 50)\,a_{\overline{10}|0.05} = 1{,}000 - 5 \times 7.721735 = 961.39$, below par.

## Modified coupon rate

When the redemption value $C$ is not the face amount, the comparison uses the modified coupon rate, the coupon per unit of redemption value:

> $$g = \frac{Fr}{C}$$

The bond sells at a premium, $P > C$, when $g > i$, at a discount when $g < i$, and at $C$ when $g = i$.

> [!example]- A 10-year $\$1{,}000$ bond pays annual coupons of $60$ and is redeemed at $1{,}050$. Does it sell at a premium or a discount at a yield rate of 5.5%? {Example}
> - The modified coupon rate is $g = 60 / 1{,}050 = 5.714\%$.
> - Since $g > i = 5.5\%$, the bond sells at a premium.
> - The price is $60\,a_{\overline{10}|0.055} + 1{,}050\,v^{10} = 1{,}066.96$, above $C = 1{,}050$.

> [!trap] Comparing the coupon rate with the yield rate when $C \ne F$
> The coupon rate $r$ decides premium or discount only when $C = F$. The bond in the last example has $r = 6\%$ on a face amount of $1{,}000$, but it is priced against $C = 1{,}050$, and $g = 5.714\%$ is the rate to compare.
