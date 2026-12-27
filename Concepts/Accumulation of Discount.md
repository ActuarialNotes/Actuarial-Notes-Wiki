---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:bf310800312a07dc06e69ad6ec92316a1a7ec37267a23347b9e3ac7ff6646c4d
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a)-b), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 326, solutions PDF p.86, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 140, questions PDF p.59, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 140, solutions PDF p.38, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §44 Amortization of Premium or Discount, PDF p.396-397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.21, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 eq. (26.5) context, s_n accumulation, PDF p.235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Accumulation of Discount.md
---

![[Media/Figures/Accumulation_of_Discount.svg|340]]

**Accumulation of Discount** is the writing up of a [[Bonds|bond]]'s [[Book Value|book value]] at each [[Coupon|coupon]], from its price $P$ to its [[Redemption Value|redemption value]] $C$, when the bond is bought at a [[Discount|discount]], $P < C$. The discount is $C - P = (Ci - Fr)\,a_{\overline{n}|i}$, by the [[Bond Price#Premium/discount formula|premium/discount formula]].

The interest earned at the yield rate $i$ on the book value is more than the coupon $Fr$, and the excess is added to the book value. In the $t$th coupon, the amount for accumulation of discount is

> $$i\,\text{BV}_{t-1} - Fr$$

- $\text{BV}_{t-1}$ is the book value just after the previous coupon, and $i\,\text{BV}_{t-1}$ is the interest earned.

Written with the bond's terms alone, it is

> $$(Ci - Fr)\,v^{n-t+1}$$

- $n$ is the number of coupons, and $n - t + 1$ is the number left just before the $t$th is paid.

The amount equals the rise in book value over the period, $\text{BV}_t - \text{BV}_{t-1}$. It is positive when $Fr < Ci$, which is when the coupon rate is below the yield rate for a bond with $C = F$. In an amortization schedule that writes every row as the coupon less the interest, this amount appears as a negative principal adjustment.

> [!example]- How much discount is accumulated in the third coupon of this bond? {Example}
> A $\$1{,}000$ par bond with 5 semiannual coupons left pays an annual coupon rate of 9%. It is bought to yield 10% convertible semiannually.
>
> > [!answer]-
> > - The coupon is $45$, the yield is $i = 5\%$ per half-year, and $Ci = 50$.
> > - The price is $1{,}000 + (45 - 50)\,a_{\overline{5}|0.05} = 978.35$, a discount of $21.65$.
> > - In the third coupon, $n - t + 1 = 3$, so the amount is $(50 - 45)\,(1.05)^{-3} = 4.32$.

## Accumulation over several coupons

Each coupon's amount is the one before it times $1 + i$. The amounts over the first $t$ coupons add up to the first coupon's amount, $(Ci - Fr)\,v^n$, times $s_{\overline{t}|i}$:

> $$(Ci - Fr)\,v^n\,s_{\overline{t}|i}$$

The book value after $t$ coupons is the price plus that total. Over all $n$ coupons the total is the discount, so the price plus the discount accumulated over the term is the redemption value.

> [!example]- What is the accumulation schedule of the bond above? {Example}
> Each row's interest is $5\%$ of the book value above it, and the amount for accumulation is that interest less the coupon of $45$:
>
> | Coupon | Interest earned | Accumulation of discount | Book value |
> | ---: | ---: | ---: | ---: |
> | 0 | | | 978.35 |
> | 1 | 48.92 | 3.92 | 982.27 |
> | 2 | 49.11 | 4.11 | 986.38 |
> | 3 | 49.32 | 4.32 | 990.70 |
> | 4 | 49.54 | 4.54 | 995.24 |
> | 5 | 49.76 | 4.76 | 1,000.00 |
>
> - Each amount is $1.05$ times the one before it.
> - The first three add up to $5\,(1.05)^{-5}\,s_{\overline{3}|0.05} = 12.35$, and $978.35 + 12.35 = 990.70$.
> - The five add up to the discount, $21.65$.
