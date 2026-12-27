---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:6ec8b00c0942d39865ea9507b051b08e5d75fcbf84ead3821736a5912d5019a5
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 37, solutions PDF p.12, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 192, solutions PDF p.49, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 346, solutions PDF p.92, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF pp.112-113, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, solutions PDF p.40, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.489-490, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, p.40; Q 148, p.40; Q 304, p.79; Q 432, p.112, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cash Flow Matching.md
---

**Cash Flow Matching** is buying assets whose cash flows equal the liability cash flows in amount and timing at every date. It is also called dedication or absolute matching.

For asset cash flows $A_t$ and liability cash flows $L_t$, the condition is

> $$A_t = L_t \quad \text{for every } t$$

Each liability is paid by the asset cash flow due on the same date, so the portfolio is fully protected against any movement in interest rates. The assets must pay exactly the liability on every date, no more and no less, so an asset that pays on a date when the liabilities are already met cannot be part of the match. Prices and yield rates are not needed to find how much of each asset to buy. They are needed only for the cost, which is the sum of the prices paid for the assets.

The simplest match is a zero-coupon bond for each liability, maturing on the liability's date with a face amount equal to the liability. Its price is the face amount discounted at that bond's own yield rate.

> [!example]- What does it cost to match these liabilities with zero-coupon bonds? {Example}
> Liabilities of $\$2{,}000$ at time 1 and $\$3{,}000$ at time 2 are matched with zero-coupon bonds yielding 4% for 1 year and 5% for 2 years.
>
> > [!answer]-
> > - The 1-year bond has face $2{,}000$ and costs $2{,}000 / 1.04 = 1{,}923.08$.
> > - The 2-year bond has face $3{,}000$ and costs $3{,}000 / 1.05^2 = 2{,}721.09$.
> > - The match costs $1{,}923.08 + 2{,}721.09 = 4{,}644.17$.

## Matching with coupon bonds

A [[Bonds|bond]] with face amount $F$ and coupon rate $r$ redeemed at par pays $Fr$ at the end of each period, and $F(1+r)$ at maturity, the last coupon with the redemption. A coupon bond bought for a later liability also pays coupons on the earlier dates. So the match is built backwards from the last liability:

1. The bond maturing last is the only asset paying on the last date, so its face amount is the last liability divided by $1 + r$.
2. Its coupons are subtracted from each earlier liability.
3. The bond maturing next covers what is left on its maturity date, and its coupons are subtracted in turn.
4. This repeats down to the shortest bond.

> [!example]- What face amount of each bond exactly matches the liabilities? {Example}
> Liabilities of $\$5{,}000$, $\$8{,}000$ and $\$6{,}000$ are due at times 1, 2 and 3. The assets available are a 3-year bond with 6% annual coupons, a 2-year bond with 4% annual coupons and a 1-year zero-coupon bond, all redeemed at par.
>
> > [!answer]-
> > - At time 3 only the 3-year bond pays, so its face is $6{,}000 / 1.06 = 5{,}660.38$. Its coupon is $339.62$.
> > - At time 2 the 2-year bond must pay $8{,}000 - 339.62 = 7{,}660.38$, so its face is $7{,}660.38 / 1.04 = 7{,}365.75$. Its coupon is $294.63$.
> > - At time 1 the zero-coupon bond must pay $5{,}000 - 339.62 - 294.63 = 4{,}365.75$, which is its face.

> [!trap] Leaving out the coupons of the longer bonds
> Each earlier liability is reduced by the coupons of every longer bond. Above, buying $5{,}000$ of the zero-coupon bond would pay $634.25$ more at time 1 than the liability.

## Cash flow matching and immunization

The assets of a cash-flow-matched portfolio have the same present value as the liabilities at every rate, so the surplus is zero whatever the rate. Many portfolios meet the conditions of [[Redington Immunization|Redington immunization]], and cash flow matching limits the investment choices to a subset of them. A Redington-immunized portfolio requires more rebalancing than a cash-flow-matched one. An asset whose present value merely equals the liabilities' present value is not a match, since a change in rates can leave it short when a later liability is due.

When an asset pays on the date a liability is due, its payment can be subtracted from that liability, and only the rest immunized with the other assets.

Cash flow matching has its own problems:

- Cash flows are often not predictable, on either side.
- For long-term liabilities it may be impossible to find assets that match exactly without creating [[Reinvestment Risk|reinvestment risk]].
- The yield on a portfolio built under these restrictions may be lower than on one with more choice.
