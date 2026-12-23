---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:49e8800839d48191b3b2b78c9c2dcfb68b22c1209dcd60ad51fe5184468f6431
  sources:
    - "SOA, The Role of the Actuary in Self-Insurance (2018), sections 4-5 and Appendix B, sha256 of the zip:adeb31907cf1f24ceba865ab5bde0f3049a6dd3df1ad1a89b2d81782df28a1bd — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip"
    - "SOA, GH 101 Curated Past Exam Solutions, PDF pp.110-112, 122, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Claim Pooling.md
---

**Claim Pooling** is the practice of removing the part of each large claim above a set amount, the **pooling point**, from a group's experience and charging the group an average cost for it instead. It is used in [[Experience Rating|experience rating]] so that one unusual claimant does not decide a group's renewal rate. A single catastrophic claim can be 5% to 15% of an employer's expected spending, and it says little about next year. The claim cost used in the rate is

> $$\text{Claim cost} = \frac{\sum_i \min(X_i, P)}{\text{Member months}} \times T + C$$

- $X_i$ is the incurred claims of member $i$ in the experience period.
- $P$ is the pooling point.
- $T$ is the trend factor to the rating period.
- $C$ is the **pooling charge**, the expected cost of claims above $P$ across the insurer's whole block, per member per month (PMPM).

> [!example]- What claim cost does this group's experience support with a pooling point of $\$200{,}000$? {Example}
> A group had 6,000 member months and $\$3{,}200{,}000$ of incurred claims. Three members had claims of $\$420{,}000$, $\$260{,}000$ and $\$150{,}000$. Trend is 8% a year for two years, and the pooling charge for the rating period is $\$38$ PMPM.
>
> > [!answer]-
> > - The amounts above the point are $220{,}000 + 60{,}000 = \$280{,}000$. The third claim is below it.
> > - Claims after pooling are $(3{,}200{,}000 - 280{,}000)/6{,}000 = \$486.67$ PMPM.
> > - Trended for two years, they are $486.67 \times 1.08^2 = \$567.65$.
> > - With the pooling charge, the claim cost is $567.65 + 38 = \mathbf{\$605.65}$ PMPM.
> > - Without pooling it would have been $533.33 \times 1.08^2 = \$622.08$. A year with no large claims would have moved the other way.

## Choosing the pooling point

| | Lower point | Higher point |
| --- | --- | --- |
| Claims kept in the experience | Fewer and steadier | More, and more variable |
| Pooling charge | Higher | Lower |
| Credibility of what is left | Higher | Lower |
| Suits | Small groups | Large groups |

A common guide for a group without stop-loss insurance is to pool claims above 10% to 15% of the group's expected claims. The point therefore rises with the size of the group. Pooling works with [[Credibility|credibility]] and doesn't replace it. Capping the claims makes the experience steadier, and what remains is then blended with the [[Manual Rate|manual rate]]:

> $$\text{Blended cost} = Z \times \text{Experience claim cost} + (1 - Z) \times \text{Manual claim cost}$$

- $Z$ is the credibility of the group's pooled experience, from 0 to 1.

The manual cost already contains an average amount of large claims, so the pooling charge must be in the experience cost before the two are blended.

## Trend above the pooling point

Claims above a fixed point grow faster than claims as a whole, which is called **leveraging**. The pooling point stays still while claims rise, so the excess on each large claim grows by more than the trend, and new claims cross the point. The pooling charge needs its own, higher trend unless the point is raised.

> [!example]- A claim of $\$300{,}000$ grows 8% and the pooling point stays at $\$200{,}000$. By how much does the pooled amount grow? {Example}
> - The pooled amount before is $300{,}000 - 200{,}000 = \$100{,}000$.
> - The claim becomes $300{,}000 \times 1.08 = \$324{,}000$, so the pooled amount becomes $\$124{,}000$.
> - It grows 24%, three times the trend.

The experience below the point has the opposite effect. Claims already at the point can't grow, so its trend is a little lower than the overall trend.

## Pooling in a retrospective settlement

Under a refund or deficit arrangement, the group's own account is settled at the end of the year. Pooling takes the large claims out of the account, and the premium that paid for them out as well:

> $$\text{Surplus} = (\text{Paid premium} - \text{Pooled premium}) - \text{Incurred claims} - \text{Retention}$$

> $$\text{Incurred claims} = \text{Paid claims} - \text{Pooled claims} + \Delta\text{IBNR}$$

- $\text{Pooled premium}$ is the pooling charge in dollars.
- $\text{Retention}$ is the insurer's expenses, taxes, risk charge and profit.
- $\Delta\text{IBNR}$ is the increase in the reserve for claims incurred but not reported.

> [!example]- What surplus does this group earn for the year? {Example}
> The group paid $\$4{,}000{,}000$ of premium, of which $\$320{,}000$ is pooled premium. Paid claims were $\$3{,}300{,}000$, of which $\$280{,}000$ was above the pooling point. The IBNR reserve rose by $\$60{,}000$. Retention is 12% of paid premium.
>
> > [!answer]-
> > - Premium left in the account is $4{,}000{,}000 - 320{,}000 = \$3{,}680{,}000$.
> > - Incurred claims are $3{,}300{,}000 - 280{,}000 + 60{,}000 = \$3{,}080{,}000$.
> > - Retention is $0.12 \times 4{,}000{,}000 = \$480{,}000$.
> > - The surplus is $3{,}680{,}000 - 3{,}080{,}000 - 480{,}000 = \mathbf{\$120{,}000}$.

## Pooling and stop-loss insurance

A self-insured employer gets the same protection by buying [[Stop-Loss Reinsurance|stop-loss insurance]]. **Specific** stop loss pays the part of one person's claims above a deductible. **Aggregate** stop loss pays when the plan's total claims, after specific recoveries, exceed a percentage of expected claims, such as 125%. To project such a plan's cost, the actuary removes claims above the specific deductible and adds the stop-loss premium. The premium then takes the place of the pooling charge.

An employer that lowers its deductible pays more premium for less volatility. The premium includes the insurer's expenses and profit, so over many years it costs more than the claims it replaces.

> [!trap] Removing the large claims and stopping there
> Claims above the pooling point will happen again somewhere in the block. A rate built on capped claims with no pooling charge is too low for every group. The charge and the pooling point must also match, since a charge for claims above $\$200{,}000$ is too small when claims are capped at $\$100{,}000$.
