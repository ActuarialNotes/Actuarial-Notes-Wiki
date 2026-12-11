---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:a8a5f42d228bfa8af909b80623ef974de7acc181679f1460ccfb4686872be42b
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 43, questions PDF p.20, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 43, solutions PDF p.13, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Achievable, FINRA SIE course — Debt securities, Bond fundamentals: Features (web page read 2026-09-28), 'call premium' paragraph, sha256:5f832c9229d83f6f5f9dedfd417b2d522c4030f7c4938ea299365a18fca947fa — https://app.achievable.me/study/finra-sie/learn/bond-fundamentals-features"
    - "U.S. SEC Investor.gov glossary, Callable or Redeemable Bonds (web page read 2026-09-28), sha256:db86cee96b21a36c190fcf34f474a1cbc56064484f608c5262ab6b487ad6fe5b — https://www.investor.gov/introduction-investing/investing-basics/glossary/callable-or-redeemable-bonds"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §47 Callable Bonds and Serial Bonds, PDF p.421, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Call Premium.md
---

![[Media/Figures/Call_Premium.svg|340]]

The **Call Premium** of a [[Callable Bond|callable bond]] is the amount by which its [[Call Price|call price]] exceeds its [[Face Value|face value]] $F$. On a call date where the call price is $C_m$, the call premium is

> $$C_m - F$$

It is paid to the bondholder as part of the call price when the bond is called. A call schedule often starts with a high call premium that falls on later call dates, down to none at maturity.

> [!example]- A $\$1{,}000$ bond is callable at $1{,}030$ after 2 years and at $1{,}015$ after 4 years. What is the call premium on each date? {Example}
> - After 2 years the call premium is $1{,}030 - 1{,}000 = 30$.
> - After 4 years it is $1{,}015 - 1{,}000 = 15$.

## Call price quoted with a call premium

A call price is often stated as the face value plus a call premium, or as a percentage of the face value. A bond callable at $102$ per $100$ of face value has a call premium of 2% of face, and a bond callable "at $100$ over par" has a call premium of $100$. The call price, premium included, is the redemption value used to price the bond to that call date.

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
