---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:0892d70c9d7f668efefd5d499e3838910e4a26f615fc05189e613b76154857c4
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 326, solutions PDF pp.86-87, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 138, questions PDF pp.58-59, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 138, solutions PDF p.38, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396-397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Amortization of Premium.md
---

![[Media/Figures/Amortization_of_Premium.svg|340]]

**Amortization of Premium** is the writing down of a [[Bonds|bond]]'s [[Book Value|book value]] at each [[Coupon|coupon]], from its price $P$ to its [[Redemption Value|redemption value]] $C$, when the bond is bought at a [[Premium|premium]], $P > C$. The premium is $P - C = (Fr - Ci)\,a_{\overline{n}|i}$, by the [[Bond Price#Premium/discount formula|premium/discount formula]].

Part of each coupon $Fr$ is interest earned at the yield rate $i$ on the book value, and the rest is the amount for amortization of premium. In the $t$th coupon, that amount is

> $$Fr - i\,\text{BV}_{t-1}$$

- $\text{BV}_{t-1}$ is the book value just after the previous coupon, and $i\,\text{BV}_{t-1}$ is the interest earned.

Written with the bond's terms alone, it is

> $$(Fr - Ci)\,v^{n-t+1}$$

- $n$ is the number of coupons, and $n - t + 1$ is the number left just before the $t$th is paid.

The amount equals the fall in book value over the period, $\text{BV}_{t-1} - \text{BV}_t$. It is positive when $Fr > Ci$, which is when the bond is at a premium.

> [!example]- How much of the third coupon of this bond is amortization of premium? {Example}
> A $\$1{,}000$ par bond with 5 semiannual coupons left pays an annual coupon rate of 9%. It is bought to yield 8% convertible semiannually.
>
> > [!answer]-
> > - The coupon is $45$, the yield is $i = 4\%$ per half-year, and $Ci = 40$.
> > - The price is $1{,}000 + (45 - 40)\,a_{\overline{5}|0.04} = 1{,}022.26$, a premium of $22.26$.
> > - In the third coupon, $n - t + 1 = 3$, so the amount is $(45 - 40)\,(1.04)^{-3} = 4.44$.

## Amortization over several coupons

Each coupon's amount is the one before it times $1 + i$, so the amounts form a geometric progression. The amounts over the first $t$ coupons add up to the first coupon's amount, $(Fr - Ci)\,v^n$, times $s_{\overline{t}|i}$:

> $$(Fr - Ci)\,v^n\,s_{\overline{t}|i}$$

The book value after $t$ coupons is the price less that total. Over all $n$ coupons the total is the premium, $P - C$.

> [!example]- What is the amortization schedule of the bond above? {Example}
> Each row's interest is $4\%$ of the book value above it, and the amount for amortization is the coupon less that interest:
>
> | Coupon | Interest earned | Amortization of premium | Book value |
> | ---: | ---: | ---: | ---: |
> | 0 | | | 1,022.26 |
> | 1 | 40.89 | 4.11 | 1,018.15 |
> | 2 | 40.73 | 4.27 | 1,013.88 |
> | 3 | 40.56 | 4.44 | 1,009.43 |
> | 4 | 40.38 | 4.62 | 1,004.81 |
> | 5 | 40.19 | 4.81 | 1,000.00 |
>
> - Each amount is $1.04$ times the one before it.
> - The first three add up to $5\,(1.04)^{-5}\,s_{\overline{3}|0.04} = 12.83$, and $1{,}022.26 - 12.83 = 1{,}009.43$.
> - The five add up to the premium, $22.26$.
