---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:da627c49db9cf658571cffd7eae7313fda93aa3c7c616def3f4d6d1bb1ac0225
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Single-Employer Plan.md
---

A **Single-Employer Plan** is a [[Retirement Plan|retirement plan]] sponsored by one employer, or by a group of companies under common control. The sponsor decides the [[Plan Design|plan design]] and, in a [[Defined Benefit Plan|defined benefit plan]], pays whatever the promised benefits turn out to cost. In a [[Multi-Employer Plan|multi-employer plan]] several unrelated employers pay a bargained rate, and the benefits adjust.

For pension insurance, U.S. law (29 U.S.C. § 1301) defines a single-employer plan as any defined benefit plan that is not a multiemployer plan.

## Who bears the risk

| | Single-employer defined benefit | Single-employer defined contribution | Multi-employer |
| --- | --- | --- | --- |
| Employer's cost | Varies with experience | A set rate | A bargained rate |
| Investment and longevity risk | Employer | Each member alone | Members as a group |
| After a loss | Contributions rise | The member's account falls | Benefits may be cut |
| Benefit | Set by a formula | An account balance | A target pension |
| Decisions | Employer | Employer sets the choices, members invest | Usually a board of trustees |
| Changing jobs | Accrual stops | The account can usually move | Accrual continues with another employer in the plan |

Members of a single-employer defined benefit plan still face one large risk. Their job and their pension depend on the same company.

> [!example]- How does a loss reach the employer here, and the members in a multi-employer plan? {Example}
> A plan loses $\$5$ million on its investments. The funding rules let a single-employer sponsor pay off the deficit over 10 years at $6\%$, with a payment at the start of each year.
>
> - The payment is $5/\ddot{a}_{\overline{10}|6\%} = 5/7.8017 = \$0.641$ million a year, on top of the normal cost.
> - The members' accrued benefits do not change.
> - In a multi-employer plan with fixed contributions there is no extra $\$0.641$ million. The trustees must find it in margins or lower benefits.

## Funding policy

The Canadian regulators' funding guideline (CAPSA Guideline No. 7) gives the goal. The assets, with future contributions, should be enough to deliver the promised benefits, and the benefits should be protected if investments fall or the employer fails. The sponsor of a single-employer plan writes the policy, which should cover:

1. The funding objectives and the sponsor's appetite for risk.
2. The main risks and how they will be managed.
3. The funding target and its range.
4. How a surplus may be used, such as for contribution holidays or better benefits.
5. The methods, the assumptions and how often to value the plan.

The policy balances the security of the benefits against stable, affordable contributions. It has to suit the sponsor's own finances and agree with the investment policy. [[Funding Policy]] sets out the limits the law puts on the choice.

| Situation | What suits the policy |
| --- | --- |
| Weak or cyclical sponsor | Pay more in good years, and limit the risk in the assets |
| Strong sponsor with an open plan | More investment risk may be affordable, with margins in the assumptions |
| Frozen plan near full funding | Avoid a trapped surplus, and move toward settlement |
| Benefits set by collective agreement | Allow for the improvements likely at the next bargaining round |

An employer often has two roles. As sponsor, it may act in its own interest when it sets the design and the funding. As plan administrator, it is a fiduciary and must act for the members. Mixing the two is a common governance failure.

## If the employer fails

Many countries run a guarantee scheme that pays part of the benefits when the sponsor is insolvent and the plan is short. In the U.S. the Pension Benefit Guaranty Corporation (PBGC) does this, and it runs separate programs for single-employer and multiemployer plans. Sponsors of single-employer plans pay a flat premium for each member and a variable one based on the plan's unfunded benefits.

The guarantee has limits. It stops at a maximum monthly amount, does not add cost-of-living increases, and covers only part of an improvement made in the five years before the plan ended. For each full year the improvement was in effect, the PBGC guarantees the larger of $20\%$ of it and $\$20$ a month.

> [!example]- How much of this member's recent increase is guaranteed? {Example}
> A plan raised a member's pension from $\$1{,}500$ to $\$1{,}800$ a month. The plan ended two years and four months later with too few assets. The total is below the legal maximum.
>
> - The increase of $\$300$ was in effect for two full years.
> - Each year adds the larger of $20\% \times 300 = \$60$ and $\$20$, which is $\$60$.
> - The guaranteed increase is $2 \times 60 = \$120$, so the guaranteed pension is $\$1{,}620$ a month.

For members, a guarantee spreads a risk they cannot diversify and often cannot judge. For the sponsor, it makes the pension promise worth more to employees even when the business is weak. The scheme itself faces four problems:

- **[[Moral Hazard]].** A weak sponsor may promise more, pay less or invest in riskier assets, because others will cover the loss.
- **[[Adverse Selection]].** Strong sponsors subsidize weak ones, so they have a reason to end their plans and leave.
- **Mispricing.** It is hard to judge each sponsor's true condition when setting premiums.
- **Systemic risk.** A market fall can hurt many sponsors and their plans at once.

Four rules help a scheme survive: limited benefits, premiums based on risk, strict funding rules and prudent matching of assets to liabilities.

## Ending the plan

A sponsor can end a U.S. single-employer plan by itself only in a standard termination, when the assets cover all the benefits, or a distress termination, when it is in financial trouble. The first settles the benefits with annuities or lump sums. [[Plan Termination]] gives the steps.

> [!idea] The idea
> One sponsor stands behind the promise, so the plan is as safe as its assets plus that sponsor's ability to pay.

> [!trap] Calling every plan with several companies a multi-employer plan
> A parent and its subsidiaries under common control count as one employer. What makes a plan multi-employer is that unrelated employers contribute to it, usually under collective agreements.
