---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:81824af2b27441f5830e3b228ecc218d859e288a43eda881e59f6a5dc0d88987
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, section 43.1, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/docs/90p08_e.doc"
    - "Ontario Regulation 193/18, sections 3 and 4, sha256:937dba5bef525ba83a0cfb566c439a0597241bac804a9f759f9b5f59edf3e3eb — https://www.ontario.ca/laws/docs/180193_e.doc"
    - "SOA, Pension Risk Transfer (June 2021), sha256:e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf"
    - "SOA, Pension Risk Transfer in Canada and the U.S. (February 2022), sha256:eb3287ac38d053d5ad487f75e2d0fef3f275a97a23a15c8f4c09a2fe96a29b97 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/pension-risk-transfer.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Annuity Purchase.md
---

An **Annuity Purchase** is a pension plan's payment of a premium to a life insurer, which takes on the payment of some or all of the plan's pensions. The insurer pays the pensioners directly in an [[Annuity Buyout|annuity buy-out]] and pays the plan in an [[Annuity Buy-In|annuity buy-in]]. The premium usually exceeds the [[Solvency Valuation|solvency]] liability it covers, so a buy-out from an ongoing plan changes how well the remaining members are funded:

> $$\text{Solvency Ratio After} = \frac{A - P}{L - L_R}$$

- $A$ and $L$ are the plan's solvency assets and liabilities before the purchase.
- $P$ is the premium.
- $L_R$ is the solvency liability of the pensions purchased.

> [!example]- How much must this Ontario employer contribute after the purchase? {Example}
> A single employer plan has solvency assets of $\$180$ million and solvency liabilities of $\$200$ million, the same as in its last filed report. It pays $\$84$ million for a buy-out of retirees whose solvency liability is $\$80$ million. Ontario requires the ratio after the purchase to be at least the greater of 0.85 and the last reported ratio.
>
> > [!answer]-
> > - The last reported ratio is $180/200 = 0.90$, so 0.90 is required.
> > - After the purchase the ratio is $(180 - 84)/(200 - 80) = 96/120 = 0.80$.
> > - The plan needs assets of $0.90 \times 120 = \$108$ million.
> > - The employer contributes $108 - 96 = \$12$ million.
> > - The retirees leave with 105% of their liability, so the 90% funding is spread over fewer members.

## Steps in a purchase

1. **Feasibility.** Decide which members to cover and whether a buy-in or a buy-out fits the plan's objectives, funding and accounting. Check the plan text, the investment policy and the law.
2. **Data.** Confirm the pensions, forms, spouses and survival of the members. Errors found later can change the premium.
3. **Request for quotations.** A consultant usually runs a competitive bid, which states the members, the type of annuity, the premium date and the first payment date.
4. **Selection.** Compare price, the insurer's credit rating, its experience and its contract terms. The administrator owes the members a duty of care, so the lowest price doesn't settle it.
5. **Payment.** The premium is paid in cash or in kind.
6. **Transition.** Review the final contract, notify the members, move the payroll in a buy-out, reconcile the data and file what the regulator requires.

## Splitting among insurers

Canadian purchases are often divided into **tranches**, each quoted separately, and different insurers may win them. Insurers differ in the sizes, ages and indexing they want, so splitting can improve the price. It also divides the exposure to any one insurer, and [[Assuris]] protection applies separately at each member company.

A large purchase can also give each insurer a share of every pension. Each member then has two or more insurers behind the benefit, and the insurers must agree on data, payment dates and how a change is reported. Agreeing who pays the member, and how the insurers settle among themselves, is part of the purchase.

## Transfers in kind

A **transfer in kind** pays the premium with the plan's own securities instead of cash. The plan avoids selling and the insurer avoids buying, which saves transaction costs. If the bonds resemble those the insurer wants to hold against the annuities, their value also moves with the premium between the quotation and the payment date, so neither side needs as much protection against a change in interest rates.

It works only for assets the insurer will accept, at a price both sides agree on. An insurer may refuse or discount securities that are illiquid, badly rated or of the wrong term.

> [!example]- What does the mismatch cost between the quotation and the payment? {Example}
> A premium of $\$50$ million is quoted and moves with interest rates like a bond of modified duration 11. Yields fall by 0.40% before it is paid. Compare a plan holding cash with one transferring $\$50$ million of bonds of duration 10.
>
> > [!answer]-
> > - The premium rises by about $50 \times 11 \times 0.004 = \$2.2$ million.
> > - The plan holding cash is $\$2.2$ million short.
> > - The bonds rise by about $50 \times 10 \times 0.004 = \$2.0$ million, so the second plan is only $\$0.2$ million short.

## What Ontario law requires

Under section 43.1 of Ontario's *Pension Benefits Act*, the administrator of a single employer plan that provides defined benefits may buy pensions for its former members, retired members and surviving spouses. The main conditions are:

- The annuity provides the same benefit. For a retired member, it pays the same amount in the same form as the plan would have paid.
- The insurer is authorized to sell annuities, and the contract meets the prescribed terms. It can't allow the payments to be assigned, except under family law.
- The solvency ratio on the day after the purchase is at least 1.0 if the last filed report showed at least 1.0. Otherwise it is at least the greater of 0.85 and the ratio in that report.
- The employer pays in any shortfall within 90 days of the purchase.
- The members concerned are given notice.

An actuary's certificate that these conditions are met is what [[Annuity Buyout#Discharge of the administrator|discharges the administrator]]. A buy-in is a plan investment and doesn't fall under this section. Other jurisdictions have their own rules, and a purchase follows the law that governs each member's pension.

## Contract review

A lawyer and the actuary compare the contract with the plan text before it is signed. The points that matter most are:

- which benefits are covered, including indexing, bridge and survivor benefits
- how the premium changes if data errors are found
- what happens if the premium or the assets arrive late
- the right to convert a buy-in, and the values paid if it ends early
- who holds and protects the members' personal information.

> [!trap] Reading the funding rule as a test before the purchase
> The Ontario ratio is measured on the day after the purchase, when the premium and the liability have both left. A plan can be above 0.85 before it and below afterwards.
