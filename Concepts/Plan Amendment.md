---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:41ccebb93d37fa62c01393983d645f3595dcbe7a8c84bd9c71bf837f0dc3e097
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Amendment.md
---

A **Plan Amendment** is a change to the terms of a [[Pension Plan|pension plan]] made by its [[Plan Sponsor|sponsor]], such as a higher accrual rate, a new early retirement subsidy or a freeze. Its effect depends on which service it covers. A change to benefits already earned moves the obligation on the day it takes effect. The past service cost is

> $$PSC = PBO_{\text{after}} - PBO_{\text{before}}$$

- $PBO$ is the projected benefit obligation, measured on the same date and the same assumptions before and after the change. IAS 19 calls it the defined benefit obligation.

A cut in past benefits gives a negative past service cost. A change that covers only future service leaves the PBO alone and moves the [[Normal Cost|service cost]].

> [!example]- What past service cost does this flat benefit increase create? {Example}
> A union plan pays $\$40$ a month for each year of service. It is raised to $\$44$ for all service of active members. The active members' PBO is $\$22$ million, the retirees' is $\$15$ million and the service cost is $\$0.90$ million.
>
> - The active benefits rise by $44/40 - 1 = 10\%$.
> - The past service cost is $10\% \times 22 = \$2.2$ million. The retirees' PBO does not change.
> - The service cost rises by $10\%$ too, to $\$0.99$ million.

## Effect on the accounting cost

The two accounting standards agree on the obligation and differ on when it reaches income.

| | ASC 715 | IAS 19 |
| --- | --- | --- |
| Where the past service cost goes first | Other comprehensive income, on the adoption date | Profit or loss |
| When it reaches income | Spread over the members' remaining years of service | All at once, when the amendment occurs |
| Members all or nearly all inactive | Spread over their life expectancy | All at once |
| Benefit cut | A credit that first reduces any earlier prior service cost, and is then spread | A credit at once |

The first-year change in the ASC 715 cost of an improvement is

> $$\Delta NPPC = \Delta SC + \Delta IC + \frac{PSC}{n}$$

- $\Delta SC$ and $\Delta IC$ are the changes in service cost and interest cost.
- $n$ is the average future working lifetime of the active members.

> [!example]- How much does the increase add to the first year's cost under each standard? {Example}
> The amendment above takes effect on January 1. The discount rate is 5% and the average future working lifetime is 11 years. Ignore any change in loss amortization.
>
> > [!answer]-
> > - The service cost rises by $\$0.0900$ million.
> > - The interest cost rises by $5\%(2.2 + 0.09) = \$0.1145$ million.
> > - Under ASC 715 the amortization is $2.2/11 = \$0.2000$ million, so the cost rises by $\$0.4045$ million.
> > - Under IAS 19 the whole $\$2.2$ million is charged at once, so profit or loss bears about $\$2.4045$ million in the first year.
> > - The PBO rises by $\$2.2$ million under both.

## Reading common amendments

| Amendment | PBO | Service cost | Other effects under ASC 715 |
| --- | --- | --- | --- |
| Close the plan to new entrants | No change | Falls over time | None at once |
| Freeze service, with pay still counting | No change | Falls to zero | Not a curtailment if members still earn benefits through pay |
| Freeze pay and service | Falls to the accumulated benefit obligation | Falls to zero | A [[Plan Curtailment\|curtailment]], so remaining prior service cost is charged at once |
| Index pensions for all service | Rises | Rises | New prior service cost to amortize |
| Cut early retirement benefits for future service only | No change | Falls if the assumptions expect early retirement | None |

IAS 19 does not treat a freeze as a curtailment, because the number of members does not fall. The change in the obligation is a past service cost, charged or credited at once.

An amendment can also change the assumptions. A new subsidy may bring retirements forward, and a freeze shortens the benefit payments the discount rate is based on.

## Valuing an indexation amendment

When payments rise at rate $g$ each year, an indexed annuity is worth the same as a level annuity valued at the lower rate

> $$j = \frac{1+i}{1+g} - 1$$

- $i$ is the discount rate.

> [!example]- How much does 2% indexing add to the value of this pension? {Example}
> A pension pays $\$12{,}000$ at the start of each year for 20 years. The plan is amended so that each payment is 2% more than the last. The discount rate is 6%. Ignore mortality.
>
> - The rate is $j = 1.06/1.02 - 1 = 3.9216\%$.
> - The annuity-due factor rises from $12.1581$ at $6\%$ to $14.2219$ at $3.9216\%$.
> - The value rises by $12{,}000(14.2219 - 12.1581) = \$24{,}765$, or $17.0\%$.
> - The benefit before retirement is still discounted at $6\%$.

## Funding and filing

An improvement for past service creates an unfunded liability that has to be paid for. The sponsor can use surplus, pay a lump sum or amortize it. In Ontario, the SOA's solutions list these steps for an improvement:

1. Notify the members.
2. File the amendment with the pension regulator and the Canada Revenue Agency within 60 days of its approval.
3. File a cost certificate within six months of that filing date, if the amendment raises contributions, the going-concern unfunded liability or the solvency deficiency.
4. Pay any lump sum needed within 60 days of filing the certificate.

The certificate shows the change in the liabilities and normal cost, and the funded ratios after the amendment. The cost of the improvement comes off the surplus first. Only what is left can support a contribution holiday.

An actuary's estimate of an amendment's cost should state its purpose and users, the data, the plan terms, the methods and the assumptions. Changing assumptions from the last valuation without saying why can hide part of the cost.

## Guarantees on recent improvements

In the U.S., the Pension Benefit Guaranty Corporation (PBGC) may not fully guarantee an increase adopted in the five years before a plan ends. Each full year the increase was in effect adds the larger of $20\%$ of the increase and $\$20$ a month. The rule limits a failing sponsor's reason to promise more just before it stops paying.

> [!trap] Creating a past service cost for a future service change
> A new accrual rate for service after the effective date changes only the service cost. There is nothing to amortize. Look for the words "for all service" before measuring a change in the PBO.
