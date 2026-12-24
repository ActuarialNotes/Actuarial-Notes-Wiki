---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3cc48b3627f968d88fba8712bf29296118467f1bb62a06e8ee74bd9f6de74abd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Capacity.md
---

A **Risk Capacity** is the most risk an organization can take before it breaks a constraint it must respect, such as a regulator's capital requirement or its need for cash. The [[Risk Appetite|risk appetite]], which is how much risk it chooses to take, has to fit inside it.

For an insurer whose main constraint is a capital ratio, the capacity for loss is

> $$\text{Capacity} = \text{capital resources} - r \times \text{required capital}$$

- $r$ is the lowest ratio of resources to required capital that the insurer may fall to.

The formula assumes that required capital stays the same after the loss.

> [!example]- How much could this life insurer lose, and how much of that does its appetite allow? {Example}
> The insurer has $\$900$ million of capital resources, and its Base Solvency Buffer under OSFI's [[LICAT]] is $\$600$ million. OSFI's supervisory target for the Total Ratio is 100%. The insurer's internal target is 125%.
>
> > [!answer]-
> > - The Total Ratio is $900/600 = 150\%$.
> > - Capacity down to the supervisory target: $900 - 1.00(600) = \$300$ million.
> > - Loss down to the internal target: $900 - 1.25(600) = \$150$ million.
> > - The appetite uses half of the capacity. The other half gives the insurer time to act before OSFI has to.

## More than one constraint

The CIA's guide to risk appetite lists several constraints for an insurer. The tightest one sets the capacity.

| Constraint | The question it asks |
| --- | --- |
| Capital | How large a loss leaves the insurer above its regulatory, rating and economic capital needs? |
| Liquidity | How much cash could it pay at short notice? |
| Earnings | How much profit could it lose and still meet what its investors expect? |
| Third-party ratings | What would cause a downgrade? |
| Reputation | What would lose the trust of customers and regulators? |
| Operational capability | How much business can its people and systems handle? |

> [!example]- Which constraint sets this insurer's capacity? {Example}
> In a severe scenario, the insurer could lose $\$300$ million before its capital ratio reached the supervisory target. The same scenario would bring $\$700$ million of surrenders. The insurer can raise $\$560$ million in that time from cash and assets it can sell. In the scenario, surrenders are proportional to the loss.
>
> > [!answer]-
> > - Capital allows a loss of $\$300$ million.
> > - Liquidity allows only $560/700 = 80\%$ of the scenario, which is a loss of $0.80(300) = \$240$ million.
> > - Liquidity is the tighter constraint, so the capacity is $\$240$ million.
> > - More capital would not raise it. More liquid assets, or a limit on surrenders, would.

## Capacity changes

Capacity depends on resources and on the business, so it moves. A loss reduces capital. A new product raises required capital. A downgrade can cut off borrowing when it is most needed. An insurer therefore measures its capacity under stress as well as today, and reviews its appetite when the capacity falls.

> [!trap] Treating capacity as the target
> Capacity is a maximum. An insurer that plans to use all of it has nothing left for a loss it did not foresee. The appetite, [[Risk Tolerance|tolerances]] and [[Risk Limit|limits]] are set inside it.
