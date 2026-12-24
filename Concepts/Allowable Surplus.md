---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b1900ba014bc5fee670ca2aae8c32cf8e7daf23acad862432ce549b287e457c9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Allowable Surplus.md
---

**Allowable Surplus** is the amount of surplus a [[Defined Benefit Plan|defined benefit]] provision can hold while the employer still makes deductible contributions. Above it, the employer must stop contributing until the excess is used up.

The Income Tax Act lets the actuary leave part of the surplus out when recommending contributions. If $L$ is the actuarial liabilities and $A$ the assets, the part left out is at most

> $$\min\left(A - L,\ 25\%\,L\right)$$

The **excess surplus** is what remains:

> $$\max\left(A - 1.25\,L,\ 0\right)$$

> [!example]- Can this employer contribute the normal cost? {Example}
> A plan has assets of $\$66$ million and going-concern liabilities of $\$50$ million. The employer's normal cost is $\$2$ million a year.
>
> > [!answer]-
> > - The surplus is $\$16$ million, and $0.25(50) = \$12.5$ million of it can be left out.
> > - The excess surplus is $66 - 1.25(50) = \$3.5$ million.
> > - It covers the first year's normal cost and $\$1.5$ million of the second, ignoring interest.
> > - The employer can make no deductible contribution until it has been used. A [[Contribution Holiday|contribution holiday]] is required, not chosen.

## Below the limit

With a surplus of 25% of liabilities or less, the employer can still contribute the normal cost. It may also take a contribution holiday if pension law and the plan's terms allow one. Provincial law often requires a cushion to be kept before a holiday starts. The two rules work in opposite directions: pension law keeps contributions going until the plan has enough, and tax law stops them once it has too much.

| Surplus | Tax rules |
| :--- | :--- |
| None, or a deficit | Normal cost and special payments are eligible |
| Up to 25% of liabilities | Normal cost is eligible. There is no deficit to fund |
| Over 25% of liabilities | Nothing is eligible until the excess is gone |

The limit rose from 20% to 25% in 2010, which gave plans more room to build a cushion.

## What the employer can do with excess surplus

- take the contribution holiday
- improve benefits, which raises $L$
- use defined benefit surplus to pay contributions to a defined contribution provision of the same plan, if the plan and pension law allow it
- take a refund, subject to [[Surplus Ownership|surplus ownership]] and the regulator's consent

> [!example]- How large an improvement would remove the excess? {Example}
> The plan above considers a benefit improvement that raises its liabilities.
>
> > [!answer]-
> > - The excess is zero when $1.25\,L = 66$, so $L = \$52.8$ million.
> > - An improvement worth $\$2.8$ million removes an excess of $\$3.5$ million, because each $\$1$ of liability also raises the allowance by 25 cents.

The test uses the valuation that supports the recommendation. In a [[Designated Plan|designated plan]] it is applied on the [[Maximum Funding Valuation|maximum funding valuation]] too.

> [!trap] Taking 25% of the assets
> The allowance is 25% of the actuarial liabilities. A funded ratio over 125% marks an excess.
