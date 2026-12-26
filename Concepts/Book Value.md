---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:b839860388c06273de70e2b98c854d063d9add20c6ef50961a4db7ac7a2043a3
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 97, solutions PDF pp.27-28, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396-397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.21, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Book Value.md
---

![[Media/Figures/Book_Value.svg|340]]

The **Book Value** of a [[Bonds|bond]] just after its $t$th [[Coupon|coupon]], $\text{BV}_t$, is the present value of its remaining payments at the [[Yield Rate|yield rate]] $i$ at which it was bought. For a bond with $n$ coupons in all, it is

> $$\text{BV}_t = Fr\,a_{\overline{n-t}|i} + C\,v^{n-t}$$

- $n - t$ is the number of coupons left. For an $N$-year bond with $m$ coupons a year, $n = Nm$.
- $C$ is the [[Redemption Value|redemption value]].

The book value starts at the price, $\text{BV}_0 = P$, and reaches the redemption value just after the last coupon, $\text{BV}_n = C$. A bond bought at a [[Premium|premium]] has its book value written down at each coupon, which is [[Amortization of Premium|amortization of premium]]. A bond bought at a [[Discount|discount]] has it written up, which is [[Accumulation of Discount|accumulation of discount]].

> [!example]- What is this bond's book value just after the 14th coupon? {Example}
> A 10-year $\$1{,}000$ par bond pays coupons semiannually at an annual coupon rate of 10%. It is bought to yield 12% convertible semiannually.
>
> > [!answer]-
> > - The coupon is $1{,}000 \times 0.05 = 50$, the yield is $i = 6\%$ per half-year, and there are $n = 20$ coupons.
> > - After the 14th coupon, $20 - 14 = 6$ coupons are left.
> > - The book value is $50\,a_{\overline{6}|0.06} + 1{,}000\,(1.06)^{-6} = 245.87 + 704.96 = 950.83$.

## Retrospective formula

The book value is also the price accumulated at the yield rate, less the coupons accumulated at the same rate:

> $$\text{BV}_t = P\,(1+i)^t - Fr\,s_{\overline{t}|i}$$

- $s_{\overline{t}|i}$ is the accumulated value of an annuity-immediate of 1 for $t$ periods.

> [!example]- For the bond above, what is the book value after the 14th coupon by the retrospective formula? {Example}
> - The price is $\text{BV}_0 = 50\,a_{\overline{20}|0.06} + 1{,}000\,(1.06)^{-20} = 885.30$.
> - Accumulated for 14 half-years, it is $885.30 \times (1.06)^{14} = 2{,}001.58$.
> - The coupons accumulate to $50\,s_{\overline{14}|0.06} = 50 \times 21.015066 = 1{,}050.75$.
> - The book value is $2{,}001.58 - 1{,}050.75 = 950.83$, as before.

## From one coupon to the next

Over a coupon period the book value earns interest at the yield rate and then drops by the coupon:

> $$\text{BV}_t = \text{BV}_{t-1}\,(1+i) - Fr$$

The interest earned in period $t$ is $I_t = i\,\text{BV}_{t-1}$. The change in book value, $Fr - I_t$, is the amount for amortization of premium or accumulation of discount in that coupon. So the book value is the price less every amount of premium amortized so far, or plus every amount of discount accumulated.

> [!example]- For the bond above, what is the interest earned in the 14th coupon? {Example}
> - With 7 coupons left after the 13th, $\text{BV}_{13} = 50\,a_{\overline{7}|0.06} + 1{,}000\,(1.06)^{-7} = 944.18$.
> - The interest earned is $I_{14} = 0.06 \times 944.18 = 56.65$.
> - The book value rises by $56.65 - 50 = 6.65$, to $\text{BV}_{14} = 944.18 \times 1.06 - 50 = 950.83$.

## Book value at a later date

Splitting the remaining payments at a later coupon $s$, the book value is the present value of the coupons up to $s$ plus the present value of the book value at $s$:

> $$\text{BV}_t = Fr\,a_{\overline{s-t}|i} + \text{BV}_s\,v^{s-t}$$

With $t = 0$ this splits the price. When two book values are given, solving this for $i$ gives the yield rate.

> [!trap] Using the market yield for book value
> Book value stays at the yield rate the bond was bought at. If market yields move to 4% per half-year after the bond above is bought at 6%, $\text{BV}_{14}$ is still $950.83$. Valuing the six remaining payments at 4% gives the bond's [[Market Value|market value]], $1{,}052.42$.
