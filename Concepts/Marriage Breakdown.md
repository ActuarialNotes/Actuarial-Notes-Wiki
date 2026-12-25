---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:903508fe1a90b9d116aae1d26e0028b886472e06d1b92c553efccd7fecdc9bb6
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 67.2 to 67.4, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario, O. Reg. 287/11 (Family Law Matters), s. 18, sha256:aef34285b5175964bb7cbd9322b303d6439c1e36922c62a907fafde07b02c121 — https://www.ontario.ca/laws/regulation/110287"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Marriage Breakdown.md
---

A **Marriage Breakdown** is the end of a marriage by separation, annulment or divorce, after which the pension earned during the marriage can be divided between the spouses. For many couples, a pension is one of the largest assets. Provincial family law decides who is owed what, and pension law decides how the plan can pay it.

## Ontario's method

Under sections 67.2 to 67.4 of Ontario's *Pension Benefits Act*, the plan's administrator does the valuation, not an actuary hired by each spouse. There are two steps.

1. The **preliminary value** is the value of the whole pension on the family law valuation date, which is usually the date of separation.
2. The **imputed value** is the part earned during the marriage. For a defined benefit pension it is

> $$I = G \times \frac{H}{J}$$

- $G$ is the preliminary value.
- $H$ is the credited service between the marriage and the valuation date.
- $J$ is all credited service up to the valuation date.

The spouse can receive at most half of the imputed value from the plan.

> [!example]- What is the most this spouse can receive from the plan? {Example}
> A member has 20 years of credited service at the family law valuation date. The couple married when the member had 8 years. The preliminary value is $\$360{,}000$.
>
> > [!answer]-
> > - Service during the marriage is $20 - 8 = 12$ years.
> > - The imputed value is $360{,}000(12/20) = \$216{,}000$.
> > - The most the spouse can receive is $0.50(216{,}000) = \$108{,}000$.
> > - The member keeps the pension earned before the marriage, and at least half of the rest.

## How the share is paid

| When the couple separates | What the spouse can receive |
|:--|:--|
| Before the pension starts | A lump sum, moved to another plan or a locked-in account |
| After the pension starts | A share of each payment, up to half of the part earned in the marriage |

A payment needs a court order, a family arbitration award or a domestic contract. After a lump sum is transferred, the former spouse has no further claim on the plan and the member's pension is reduced. The couple can also leave the pension whole and balance it with other property, such as the house.

## Federally regulated plans

The federal act leaves the division to provincial property law (section 25). A member can assign all or part of the pension to the spouse, who is then treated as a member who left the plan on that date. That gives the spouse the same [[Portability|portability]] choices as any other leaver.

## What the value is used for

A value for family law is not the same as a [[Commuted Value|commuted value]] for a transfer. Where the law doesn't set the basis, the actuary follows section 4500 of the CIA's Standards of Practice, which covers the [[Capitalized Value|capitalized value]] of a pension on marriage breakdown.

> [!trap] Taking half of the whole pension
> Service before the marriage and after the separation doesn't count. The 50% limit applies to the imputed value, not to the preliminary value.
