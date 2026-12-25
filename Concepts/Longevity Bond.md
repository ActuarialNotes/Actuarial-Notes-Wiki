---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:884aaf2947183cc2eff58db1aeb1bcff50ed003c94685d046ebd8cef2a1b3d6d
  sources:
    - "Blake, Cairns and Dowd, Living with Mortality (2006), sections 4.2, 4.3 and 6, sha256:b929524449b1e2e5a6fabf6c1d209ae96ae1daa0c3237e582ccdc723ac2c600d — https://www.actuaries.org.uk/system/files/documents/pdf/63613baj121153-2282006blake.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Longevity Bond.md
---

A **Longevity Bond** is a bond whose payments depend on how many members of a chosen group are still alive. The payments fall as the group dies, in the same way as the payments on a set of [[Life Annuity|life annuities]]. If people live longer than expected the bond pays more, so it hedges [[Longevity Risk|longevity risk]] for a pension plan or annuity insurer.

The coupon at the end of year $t$ is

> $$\text{Coupon}_t = C \times S(t)$$
>
> $$S(t) = (1 - m_1)(1 - m_2)\cdots(1 - m_t)$$

- $C$ is the coupon fixed at the start.
- $S(t)$ is the **survivor index**, the proportion of the group still alive.
- $m_j$ is the group's death rate in year $j$.

> [!example]- What does this bond pay in its first three years? {Example}
> The coupon $C$ is £50 million, and the death rates in the first three years are 1.5%, 1.7% and 1.9%.
>
> > [!answer]-
> > - $S(1) = 0.985$, so the first payment is £49.25 million.
> > - $S(2) = 0.985 \times 0.983 = 0.96826$, which gives £48.41 million.
> > - $S(3) = 0.96826 \times 0.981 = 0.94986$, which gives £47.49 million.
> > - If deaths were lighter than this, every later payment would be higher too, because each year's index builds on the last.

## Kinds of longevity bond

| Kind | Payments |
| :--- | :--- |
| Classical, or survivor, bond | Coupons in proportion to $S(t)$ until the last member of the group dies |
| Zero-coupon longevity bond | One payment in proportion to $S(T)$ at date $T$ |
| Principal-at-risk bond | An ordinary bond whose principal is cut if a mortality index passes a trigger |

The last kind can protect either side. Swiss Re's bond of December 2003 cut the principal if deaths in several countries jumped, so it protected an insurer against high mortality.

## The EIB and BNP Paribas bond

A 25-year bond was announced in November 2004, to be issued by the European Investment Bank and arranged by BNP Paribas. Its face value was £540 million. The coupons were £50 million times the survivor index of men in England and Wales who were 65 in 2002. There was no repayment of principal at the end. It didn't attract enough buyers and was withdrawn.

The reasons help to explain why the market has stayed small:

- **Term.** Payments stopped after 25 years, when the members would be 90. The risk of very long lives beyond that stayed with the plan.
- **[[Basis Risk|Basis risk]].** One group of men isn't like a plan with members of both sexes and many ages, whose own mortality may differ from the nation's.
- **Capital.** The buyer had to pay for the whole bond to hedge a small part of its risk. A [[Longevity Swap|longevity swap]] needs much less cash.
- **Sellers.** Few investors gain when people live longer, so there are few natural issuers.

## Compared with a longevity swap

| | Longevity bond | [[Longevity Swap\|Longevity swap]] |
| :--- | :--- | :--- |
| Cash at the start | The full price | None, though collateral may be needed |
| Survivors measured | Usually a national index | Usually the plan's own members |
| Credit risk | The issuer of the bond | The swap's counterparty |
| Trading | Can be sold | A private contract |

> [!trap] Mixing up the two directions
> An annuity insurer loses when people live longer and buys a bond that then pays more. A life insurer loses when people die early, and issues a bond whose principal it can then keep.
