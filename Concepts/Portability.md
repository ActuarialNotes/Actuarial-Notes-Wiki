---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:49acea153716b32726dda5aa5e204a19293f91721ac9f116b9e2116f5c7efc88
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Portability.md
---

**Portability** is a member's right to move the value of an earned pension out of the plan when leaving it. The amount moved is the [[Commuted Value|commuted value]] in a [[Defined Benefit Plan|defined benefit plan]], and the account balance in a [[Defined Contribution Plan|defined contribution plan]].

A member who leaves an Ontario or federally regulated plan can choose among these:

- a transfer to a new employer's plan, if that plan accepts it
- a transfer to a locked-in savings arrangement
- a life annuity bought from an insurer, which can't start before the plan would have paid the pension
- no transfer, with a deferred pension from the plan

The right covers members who are not yet entitled to an immediate pension. A member who is within ten years of the normal retirement date can transfer only if the plan allows it. The federal act then also needs the spouse's consent.

> [!example]- Who has the right to transfer? {Example}
> A federally regulated plan has a pensionable age of 65 and is silent on transfers after 55. Three members leave, aged 35, 54 and 58.
>
> > [!answer]-
> > - The members aged 35 and 54 can't start a pension yet, so they have the right to transfer.
> > - The member aged 58 can already retire. The plan doesn't allow a transfer, so this member takes an immediate or deferred pension.

## When the plan is short of money

A full transfer from an underfunded plan takes assets away from the members who stay. In Ontario, section 19 of Regulation 909 limits the first payment to

> $$T = CV \times \min(TR,\,1)$$

- $CV$ is the commuted value.
- $TR$ is the plan's transfer ratio, its solvency assets divided by its solvency liabilities, with adjustments set by the regulation.

The plan must pay the rest, with interest, within five years. It can pay sooner if the employer puts in the missing amount.

> [!example]- How much can this member transfer today? {Example}
> The commuted value is $\$220{,}000$ and the plan's transfer ratio is 0.88.
>
> > [!answer]-
> > - The first payment is $220{,}000(0.88) = \$193{,}600$.
> > - The balance of $\$26{,}400$ is paid within five years, with interest.
> > - The departure has left the funded position of the remaining members unchanged, because the member took 88% of the liability and 88% of the assets behind it.

## The tax limit

Tax law limits how much can move to a registered account without tax. The part above the limit is paid in cash and taxed that year. This often affects members with large pensions when interest rates are low.

## The choice the member makes

A transfer gives the member control over the investments and leaves money for the estate. It also moves the investment and [[Longevity Risk|longevity risk]] from the plan to the member. A deferred pension keeps those risks with the plan, but the member depends on the plan's funding.

> [!trap] Treating portable as unlocked
> A transfer changes who holds the money. The [[Locking-In|locking-in]] rules go with it.
