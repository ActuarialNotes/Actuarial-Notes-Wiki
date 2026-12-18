---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-18
  last_checked_by: agent:validate-v1
  content_hash: sha256:15005cdd3d49bcd4ab1132f872e9fa4c18c834cd19451c00b115177a8a829090
  sources:
    - "Achievable, FINRA SIE course — Debt securities, Bond fundamentals: Features (read 2026-12-18): 'When a bond is called, the issuer must pay bondholders: Any accrued interest, The bond's par value, Any call premium'; 'A call premium is the amount above par ($1,000) the issuer must pay to call the bond' — https://app.achievable.me/study/finra-sie/learn/bond-fundamentals-features"
    - "U.S. SEC Investor.gov glossary, Callable or Redeemable Bonds (read 2026-12-18): 'it pays investors the call price (usually the face value of the bonds) together with accrued interest … Sometimes a call premium is also paid' — https://www.investor.gov/introduction-investing/investing-basics/glossary/callable-or-redeemable-bonds"
    - "SOA Exam FM Sample Questions (file re-issued; read 2026-12-18, sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b), Q43, PDF p.20: 'The bond can be called at 100 over the par value of 1100 on any coupon date starting at the end of year 5' — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Call Premium.md
---

![[Media/Figures/Call_Premium.svg|340]]

A **Call Premium** is an amount above the [[Face Value|face value]] $F$ that the issuer of a [[Callable Bond|callable bond]] sometimes pays when it calls the bond before maturity. When a call on date $m$ pays $C_m$, the call premium is

> $$C_m - F$$

- $C_m$ is the amount paid on the call, besides the coupon due. On Exam FM it is given as the [[Call Price|call price]], premium included.

> [!example]- A $\$1{,}000$ bond is callable at $1{,}030$ after 2 years and at $1{,}015$ after 4 years. What is the call premium on each date? {Example}
> - After 2 years the call premium is $1{,}030 - 1{,}000 = 30$.
> - After 4 years it is $1{,}015 - 1{,}000 = 15$.

## Call price quoted with a call premium

A call price can be stated as the face value plus a call premium. A bond that "can be called at 100 over the par value of 1100" pays $1{,}200$ on a call, a call premium of $100$. That amount is the redemption value used to price the bond to that call date.

> [!example]- What does an early call of this bond pay, and what is its price to the earliest call? {Example}
> A 10-year bond with face value $\$1{,}100$ pays coupons semiannually at an annual coupon rate of 4%. It can be called at $100$ over par on any coupon date from the end of year 5. The yield is 5% convertible semiannually.
>
> > [!answer]-
> > - An early call pays the coupon of $1{,}100 \times 0.02 = 22$ and the call price of $1{,}100 + 100 = 1{,}200$.
> > - The earliest call is after 10 half-years, at $i = 2.5\%$.
> > - The coupons are worth $22\,a_{\overline{10}|0.025} = 192.545$, and the call price is worth $1{,}200\,(1.025)^{-10} = 937.438$.
> > - The price to that call is $192.545 + 937.438 = 1{,}129.98$.

> [!trap] Call premium versus buying at a premium
> A call premium is part of what the issuer pays on a call. A bond bought at a [[Premium|premium]] is one whose price exceeds its redemption value. A bond with a call premium can still be bought at a discount, as the one above is against its call price of $1{,}200$.
