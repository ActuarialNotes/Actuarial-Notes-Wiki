---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:7e152a56b71cdd3f1a9e261a93821bb6e7ea321d1b9367eb22ff9cf8f1628e8c
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.21, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Bond Amortization.md
---

**Bond Amortization** is the division of each [[Coupon|coupon]] of a [[Bonds|bond]] into interest earned at the yield rate and a principal adjustment that moves the [[Book Value|book value]] from the price $P$ to the [[Redemption Value|redemption value]] $C$. The bond amortization schedule sets this out coupon by coupon, as a loan's [[Amortization Schedule|amortization schedule]] does for its payments.

For a bond with coupon $Fr$, bought to yield $i$ per coupon period, the interest earned in the $t$th coupon is

> $$I_t = i\,\text{BV}_{t-1}$$

- $\text{BV}_{t-1}$ is the book value just after the $(t-1)$th coupon, with $\text{BV}_0 = P$.

The principal adjustment in the $t$th coupon is the rest of the coupon. For a bond with $n$ coupons, it is

> $$\text{PR}_t = Fr - I_t$$

> $$\text{PR}_t = (Fr - Ci)\,v^{n-t+1}$$

- $v = \frac{1}{1+i}$.
- $n - t + 1$ is the number of coupons left just before the $t$th is paid.

The book value just after the $t$th coupon is

> $$\text{BV}_t = \text{BV}_{t-1} - \text{PR}_t$$

The book value ends at the redemption value just after the last coupon, $\text{BV}_n = C$. When the bond is bought at a [[Premium|premium]], $\text{PR}_t > 0$ and the book value is written down each period, which is [[Amortization of Premium|amortization of premium]]. When it is bought at a [[Discount|discount]], $\text{PR}_t < 0$ and the book value is written up, which is [[Accumulation of Discount|accumulation of discount]].

> [!example]- What is the bond amortization schedule of this bond? {Example}
> A 3-year bond with face value $\$1{,}000$ pays 8% annual coupons and is redeemable at $\$1{,}050$. It is bought to yield 7%.
>
> > [!answer]-
> > - The coupon is $Fr = 80$, and $Ci = 1{,}050 \times 0.07 = 73.50$, so the bond is bought at a premium.
> > - The annuity factor is $a_{\overline{3}|0.07} = 2.624316$.
> > - By the [[Bond Price#Premium/discount formula|premium/discount formula]], the price is $P = 1{,}050 + 6.50 \times 2.624316 = 1{,}067.058$.
> > - Each row's interest is $7\%$ of the book value above it, and the principal adjustment is the coupon less that interest:
> >
> > | $t$ | Coupon | Interest $I_t$ | Principal adjustment $\text{PR}_t$ | Book value $\text{BV}_t$ |
> > | ---: | ---: | ---: | ---: | ---: |
> > | 0 | | | | 1,067.058 |
> > | 1 | 80 | 74.694 | 5.306 | 1,061.752 |
> > | 2 | 80 | 74.323 | 5.677 | 1,056.075 |
> > | 3 | 80 | 73.925 | 6.075 | 1,050.000 |
> > | Total | 240 | 222.942 | 17.058 | |
> >
> > - The book value ends at the redemption value, $\$1{,}050$.

## Sums of the principal adjustments

The principal adjustments form a geometric progression with ratio $1 + i$. Over all $n$ coupons they add up to the premium or discount:

> $$\sum_{t=1}^{n} \text{PR}_t = P - C$$

The interest earned over all $n$ coupons is the coupons less that amount:

> $$\sum_{t=1}^{n} I_t = nFr - (P - C)$$

> [!example]- A $\$1{,}000$ par bond with 20 coupons of $\$50$ is bought for $\$885.30$. How much interest is earned over its life? {Example}
> - The bond is bought at a discount, so $P - C = 885.30 - 1{,}000 = -114.70$.
> - The coupons total $20 \times 50 = 1{,}000$.
> - The interest earned is $1{,}000 - (-114.70) = 1{,}114.70$.

## One row of the schedule

One row can be found without the rest of the table. Value $\text{BV}_{t-1}$ at the original yield from the remaining coupons and redemption value, as the [[Book Value|book value]] formula does. Then take $I_t$ and $\text{PR}_t$ from it.

> [!example]- What are the interest earned and the principal adjustment in the 5th coupon of this bond? {Example}
> A bond with face amount $\$1{,}000$, redeemable at par, pays a coupon of 5% per period and has 20 coupons until maturity. It is bought to yield 6% per period.
>
> > [!answer]-
> > - The book value just after the 4th coupon is the value of the 16 coupons and the redemption value still to come.
> > - At 6%, $a_{\overline{16}|} = 10.105895$ and $v^{16} = 0.393646$.
> > - $\text{BV}_4 = 50 \times 10.105895 + 1{,}000 \times 0.393646 = 898.94$.
> > - The interest earned is $I_5 = 0.06 \times 898.94 = 53.94$.
> > - The principal adjustment is $\text{PR}_5 = 50 - 53.94 = -3.94$, so the book value is written up by $3.94$, to $\text{BV}_5 = 902.88$.
> > - As a check, $(Fr - Ci)\,v^{16} = (50 - 60) \times 0.393646 = -3.94$.

> [!trap] Writing the book value down to the face amount
> The book value runs to the redemption value $C$, not to the face amount $F$. For the 3-year bond above, the premium amortized is $1{,}067.058 - 1{,}050 = 17.058$. Writing the book value down to $\$1{,}000$ would amortize $67.058$, which is wrong.
