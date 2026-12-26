---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:38fddd9908fa0f644d8e15ce63e37f196743af173ba18214f8e2f51ac52eb9b1
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cost Sharing.md
---

**Cost Sharing** is the division of the cost of a group benefit plan between the employer and the members. Members share the cost in two ways: by paying part of the premium, and by paying part of each claim through a [[Deductible|deductible]], [[Coinsurance|coinsurance]] or a maximum.

If $T$ is the total cost of the covered benefits, the employer pays

> $$E = T - (\text{member premiums}) - (\text{member share of claims})$$

> [!example]- How much of the cost does each side bear in this dental plan? {Example}
> Dentists charge members $\$1{,}000{,}000$ in a year. The plan pays 80% of each claim, with no deductible. The insurer's expenses are $\$100{,}000$. Members pay 25% of the premium, which just covers claims and expenses.
>
> > [!answer]-
> > - Members pay 20% of the charges at the dentist: $\$200{,}000$.
> > - The premium is $800{,}000 + 100{,}000 = \$900{,}000$, and members pay $0.25 \times 900{,}000 = \$225{,}000$ of it.
> > - The total cost is $\$1{,}100{,}000$. Members bear $\$425{,}000$, or 38.6%.
> > - The employer bears $\$675{,}000$, although its share of the premium is 75%.

## Sharing premiums

| Arrangement | Effect |
| :--- | :--- |
| Employer pays all | Everyone joins, so there is no [[Adverse Selection\|adverse selection]]. The employer bears every increase |
| A fixed percentage each | Increases are shared in the same proportion |
| Employer pays a flat amount | Members bear the whole of every increase |
| Members pay all | The employer bears no cost. Healthy members may drop out if the plan is optional |

Which benefit each side pays for matters as much as how much each pays, because the [[Taxation of Group Benefits|tax rules]] differ by benefit. For federal income tax, an employer's health and dental premium is not taxed to the member, but its life insurance premium is. Disability benefits are tax free only if members paid the whole premium.

> [!example]- How can the same split of cost leave members better off after tax? {Example}
> The yearly premium for each member is $\$2{,}400$ for health and dental, $\$900$ for long-term disability and $\$300$ for life insurance. The employer pays two thirds of the total. The disability benefit would be $\$30{,}000$ a year, and the member's tax rate is 30%, or 20% while disabled.
>
> > [!answer]-
> > - The total is $\$3{,}600$, so the employer pays $\$2{,}400$ and the member $\$1{,}200$ under any design.
> > - If each benefit is split two thirds to one third, the employer's $\$200$ for life insurance is taxed, which costs the member $\$60$ a year. The disability benefit is taxable too, because the employer paid part of that premium.
> > - If the employer pays all of the health and dental premium and the member pays for disability and life, nothing is added to the member's income.
> > - The disability benefit is then tax free, which saves the member about $0.20 \times 30{,}000 = \$6{,}000$ a year while disabled.
> > - The employer's cost is the same in both.

In Québec, the employer's health and dental premium is added to the member's income for provincial tax, so the gain there is smaller.

## Sharing claims

For a claim of $X$ with a deductible $d$ and coinsurance $c$, the plan pays

> $$c \times \max(X - d,\ 0)$$

Sharing claims lowers the plan's cost in two ways. Part of each claim moves to the member, and members who pay something tend to use fewer services. A fixed-dollar deductible loses its force over time, because it stays the same while claims grow. The plan's cost then rises faster than the claims do.

> [!example]- Claims rise 10%. How fast does the plan's cost rise? {Example}
> A drug plan has a $\$200$ deductible and pays 80% of the rest. A member's yearly claims rise from $\$1{,}000$ to $\$1{,}100$.
>
> > [!answer]-
> > - The plan paid $0.80 \times (1{,}000 - 200) = \$640$, and now pays $0.80 \times (1{,}100 - 200) = \$720$.
> > - Its cost rises by $80/640 = 12.5\%$.
> > - The member's share rises from $\$360$ to $\$380$, or 5.6%.

> [!trap] Moving cost to members and calling it a saving
> A higher deductible cuts the employer's cost at once, but most of the cut is paid by the members who claim. A real saving comes only from claims that no longer happen.
