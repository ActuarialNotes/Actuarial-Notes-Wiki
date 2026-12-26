---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:fdd133e090a2c844eb38e32a0396122ae8ade10431aed0a98c1767b702bad099
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.384-385, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, pp.20-21, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Yield Rate.md
---

![[Media/Figures/Yield_Rate.svg|340]]

The **Yield Rate** of a [[Bonds|bond]], also called its yield to maturity, is the interest rate actually earned by an investor who buys the bond at its price and holds it to redemption. It is the single effective rate $i$ per coupon period at which the present value of the bond's payments equals its price $P$, so it is the $i$ that solves

> $$P = Fr\,a_{\overline{n}|i} + C\,v^n$$

- $Fr$ is the [[Coupon|coupon]], $C$ the [[Redemption Value|redemption value]] and $n$ the number of coupon periods.
- $v = \frac{1}{1+i}$.

The [[Coupon Rate|coupon rate]] is fixed by the bond's terms, and the yield rate depends on the price paid. The equation has no closed-form solution for $i$, so it is solved numerically. On a BA II Plus, enter $N = n$, $PV = -P$, $PMT = Fr$ and $FV = C$, then compute $I/Y$. A yield per half-year is doubled to give the nominal annual yield convertible semiannually.

> [!example]- A $\$1{,}000$ 3-year bond with 5% annual coupons, redeemed at par, sells for $950.26$. What is its yield rate? {Example}
> - The yield solves $950.26 = 50\,a_{\overline{3}|i} + 1{,}000\,v^3$.
> - At 6.5% the right side is $960.27$, and at 7% it is $947.51$, so $i$ lies between them.
> - Solving exactly, with $N = 3$, $PV = -950.26$, $PMT = 50$, $FV = 1{,}000$, gives $i = 6.89\%$.
> - The bond sells below par because its coupon rate, 5%, is below its yield rate.

## Yield rate of a zero-coupon bond

A bond that pays only $C$ after $n$ periods has $P = C\,v^n$. Solving for $v^n$ and taking the $n$th root gives

> $$i = \left(\frac{C}{P}\right)^{1/n} - 1$$

> [!example]- A zero-coupon bond pays $\$1{,}000$ at the end of 10 years and sells for $500$. What is its annual yield rate? {Example}
> - $(1 + i)^{10} = 1{,}000 / 500 = 2$.
> - $i = 2^{1/10} - 1 = 7.18\%$.

## Price and yield rate

Price and yield rate move in opposite directions. When the yield rate rises, the price falls. For the same payments, a higher yield rate means a lower price, so the asset with the highest yield is the cheapest way to buy a given set of cash flows. By the [[Bond Price#Premium/discount formula|premium/discount formula]], a bond redeemed at par sells at a [[Premium|premium]] when its coupon rate exceeds its yield rate and at a [[Discount|discount]] when it is below.

## Other unknowns in the same equation

The same equation, or the same calculator keys, gives any one unknown from the others. With $P$, $Fr$, $C$ and $i$ given, computing $N$ gives the number of coupon periods, and dividing by the coupons a year gives the term in years. An unknown rate in an annuity, given $K\,a_{\overline{n}|i}$ or $s_{\overline{n}|i}$, is found the same way.

The same idea gives the yield on any transaction. A lender's yield rate is the rate at which the present value of the payments received equals the amount lent. In general it is the [[Internal Rate of Return|internal rate of return]], the rate at which the [[Net Present Value|net present value]] of all the cash flows is zero.

When a [[Callable Bond|callable bond]] is called, the yield the investor earns is found from the price and the payments actually received up to the call date.
