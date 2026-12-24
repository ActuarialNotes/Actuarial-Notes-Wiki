---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a20954e0a46097581733d427e4ecd12114619779838eb42d6c1bf6d0141e745a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Seriatim Valuation.md
---

A **Seriatim Valuation** is a [[Valuation|valuation]] that calculates the liability separately for each policy, certificate or claim, using that record's own data, and then adds the results. The alternative is an **aggregate valuation**, which applies one factor or average to the whole block.

The two calculations are

> $$V_{\text{seriatim}} = \sum_{j=1}^{N} V_j \qquad\qquad V_{\text{aggregate}} = F \times E$$

- $V_j$ is the liability for record $j$, from its own age, amount, duration and benefit period.
- $N$ is the number of records.
- $F$ is a reserve factor and $E$ is the exposure it applies to, such as last year's premium or claims.

| | Seriatim | Aggregate |
| :--- | :--- | :--- |
| Data | A complete record for each life | Totals for the block |
| Work | Heavy, though systems do it | Light |
| When the mix of lives changes | Follows it | Goes out of date until the factor is reset |
| Usual group uses | Open long-term disability and waiver claims, paid-up life, optional life at guaranteed rates | [[IBNR]], short-term disability, health and dental |

> [!example]- Which approach shows what happened to this disability block? {Example}
> A year ago an insurer held $\$6$ million for 60 open disability claims, or 1.2 times annual benefits of $\$5$ million. Now there are again 60 claims with benefits of $\$5$ million a year. A year ago the average time left to age 65 was 6 years, and it is now 11 years.
>
> > [!answer]-
> > - The aggregate factor gives $1.2 \times 5 = \$6$ million again, because benefits haven't changed.
> > - A seriatim valuation uses each claimant's age, and it rises because benefits can now run for much longer.
> > - The factor was right for the old block. Its use now would leave the reserve too low.

## When group cover behaves like individual insurance

Most employer group contracts are valued in aggregate for claims not yet incurred, because the insurer can change the rates at the next renewal. The CIA's note on group valuation points to a seriatim valuation when a group policy is, in effect, a collection of individual policies. Optional life insurance, association plans and creditor insurance can be like this, when rates are guaranteed beyond the next renewal or the cover is paid up.

Three features weaken the need for it:

- **Step rates** that rise with age keep each member's premium close to their cost.
- **An employer subsidy** makes the plan good value for healthy members too, so fewer of them leave.
- **[[Refund Accounting|Refund accounting]]** passes the result to the policyholder.

> [!example]- Does this optional life plan need a reserve for each member? {Example}
> An optional life plan charges every member $\$1.20$ a year for each $\$1{,}000$ of insurance, and the rate is guaranteed for five years. Each has $\$100{,}000$. Expected claims next year for each $\$1{,}000$ are $\$0.80$ for Asha, 40, $\$3.20$ for Ben, 52, and $\$8.00$ for Carla, 60.
>
> > [!answer]-
> > - Each member pays $1.20 \times 100 = \$120$.
> > - Expected claims are $\$80$, $\$320$ and $\$800$, so the insurer expects $+\$40$, $-\$200$ and $-\$680$.
> > - The plan is short by $\$840$ in the first year alone, and members like Asha have a reason to leave.
> > - The insurer can't change the rate for five years, so it needs a seriatim projection that lets premiums, ages and lapses run forward for each member.
> > - With step rates of $\$0.80$, $\$3.20$ and $\$8.00$, each member would pay their own cost and the reserve would be close to zero.

## Checking a seriatim result

The total still needs a check from outside the model. Three common ones are reconciling the number of records and the benefits to the administration system, following each closed claim from last year's reserve to its actual cost, and comparing the average reserve for each life with last year's. A self-administered group may supply only totals, and then the actuary has to approximate.

> [!trap] Trusting detail over data
> A calculation for every record repeats every error in the file. A missing birth date that defaults to age 20 gives a long, large and wrong reserve.
