---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e3265241fda74f0bd9a920e3346c7c5c3ddad6ad3fcbf205ba6f25b0d03ff3a
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.380, p.384-385, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 40, questions PDF pp.19-20, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.21, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Bonds.md
---

![[Media/Figures/Bonds.svg|340]]

A **Bond** is an interest-bearing security whose issuer promises to pay stated amounts on stated future dates. The investor who buys it lends the price to the issuer.

A bond with face amount $F$ and coupon rate $r$ per coupon period pays a [[Coupon|coupon]] of $Fr$ at the end of each of its $n$ coupon periods, and its [[Redemption Value|redemption value]] $C$ with the last coupon. Its [[Bond Price|price]] at a [[Yield Rate|yield rate]] $i$ per coupon period is the present value of those payments, which is

> $$P = Fr\,a_{\overline{n}|i} + C\,v^n$$

- $a_{\overline{n}|i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.
- $v = \frac{1}{1+i}$.

Rates are annual unless a question says otherwise. A coupon rate or a yield rate convertible $m$ times a year is divided by $m$ to give the rate per coupon period. Unless a question says otherwise, $C = F$. A zero-coupon bond pays no coupons, so its price is $C\,v^n$.

> [!example]- What is the price of a $\$1{,}000$ 5-year bond with 6% annual coupons, redeemed at par, at a yield rate of 7%? {Example}
> - The coupon is $Fr = 1{,}000 \times 0.06 = 60$, and $C = 1{,}000$.
> - At $i = 7\%$, $a_{\overline{5}|0.07} = 4.100197$ and $v^5 = 0.712986$.
> - The price is $60 \times 4.100197 + 1{,}000 \times 0.712986 = 959.00$.

## Terms of a bond

The terms fixed when the bond is issued:

- **[[Face Value|Face value]]** $F$, also called par value, on which the coupons are calculated.
- **[[Coupon Rate|Coupon rate]]** $r$ per coupon period, and the **[[Coupon|coupon]]** $Fr$ it gives.
- **[[Redemption Value|Redemption value]]** $C$, paid at the end of the term.
- **[[Term of Bond|Term]]**, the time from issue to the maturity date, which sets $n$.
- **[[Callable Bond|Callable]]** or **[[Non-Callable Bond|non-callable]]**: whether the issuer may redeem the bond early, at a **[[Call Price|call price]]** that may include a **[[Call Premium|call premium]]**.

## Values of a bond

The values that depend on a yield rate:

- **[[Bond Price|Price]]** $P$, the present value of the payments at the buyer's yield rate.
- **[[Yield Rate|Yield rate]]** $i$, the rate at which the present value of the payments equals the price.
- **[[Book Value|Book value]]** $\text{BV}_t$, the present value of the remaining payments at the yield rate the bond was bought at.
- **[[Market Value|Market value]]**, the present value of the remaining payments at the yield rate a buyer requires on the day.
- **[[Amortization of Premium|Amortization of premium]]** and **[[Accumulation of Discount|accumulation of discount]]**, the change in book value at each coupon.
- **[[Reinvestment of Coupons|Accumulated value with reinvestment of coupons]]**, the coupons accumulated at a reinvestment rate plus the redemption value.
