---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e5715f76d9923623958254d7e9ba782ebd77986af8e41c847a6a1a75561126fe
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Individual Pension Plan.md
---

An **Individual Pension Plan** (IPP) is a small [[Defined Benefit Plan|defined benefit]] plan that a company sets up for its owner or a few key people. In the Income Tax Regulations it is a plan with fewer than four members, at least one of them related to a participating employer. A larger plan also counts if members were added mainly to escape the definition.

At older ages it lets a company shelter more than an [[Registered Retirement Savings Plan|RRSP]] does. The yearly cost of one more year of pension at the limit, for a member $k$ years from 65, is about

> $$DBL \times \left(\frac{1.055}{1.075}\right)^{k} \times a$$

- $DBL$ is the defined benefit limit.
- $a$ is the value at 65 of $\$1$ a year of pension.
- 5.5% and 7.5% are the growth and interest rates that a [[Maximum Funding Valuation|maximum funding valuation]] requires.

> [!example]- When does the IPP beat the RRSP? {Example}
> For 2026 the defined benefit limit is $\$3{,}932.22$ and the RRSP limit is $\$33{,}810$. Take $a = 14$. Compare an owner aged 40, 50 and 60.
>
> > [!answer]-
> > - Age 40: $3{,}932.22(1.055/1.075)^{25}(14) = \$34{,}424$, about the same as an RRSP.
> > - Age 50: $\$41{,}536$.
> > - Age 60: $\$50{,}117$, which is $\$16{,}307$ more than an RRSP allows.

## Other advantages

- **Past service.** The company can fund service with it from before the plan began. The member normally has to move RRSP savings into the plan first. For a connected person, benefits for service before 1991 need the Minister's acceptance.
- **Shortfalls.** If investments do badly, the company can make extra deductible contributions. An RRSP holder can't.
- **Terminal funding.** Early retirement and full indexing can be funded when the member retires.
- **Fees.** The company pays the plan's fees, so they don't come out of the member's savings.

## Drawbacks

- Actuarial valuations, filings and fees every year or few years
- Money that is locked in where pension standards law applies
- Little RRSP room, since a full accrual gives a [[Pension Adjustment|PA]] $\$600$ short of the money purchase limit
- Contributions that stop when returns are high and the plan has [[Allowable Surplus|excess surplus]]

## Rules made for IPPs

| Rule | Purpose |
| :--- | :--- |
| Past service with an unrelated former employer's defined benefit plan can't be recognized, and that plan's benefits can't be transferred in | Stops a one-person company from being used to escape the maximum transfer value |
| The [[Past Service Pension Adjustment\|PSPA]] for past service is based on the member's RRSP savings and room | Makes existing savings pay for past service first |
| A minimum amount must be paid each year after the member turns 71, up to the plan's surplus | Matches the minimum withdrawals from a RRIF |

> [!example]- Should this client set one up? {Example}
> A consultant aged 58 has just incorporated after 25 years in a provincial government plan. She expects to pay herself $\$60{,}000$ a year and wants to move her $\$1.4$ million commuted value into an IPP.
>
> > [!answer]-
> > - The IPP can't recognize service with the former employer or take the transfer.
> > - At $\$60{,}000$ the pension earned is only $\$1{,}200$ a year. The costs would take much of the gain.
> > - The Canada Revenue Agency would probably see the plan's main purpose as receiving the transfer and refuse to register it.
> > - She should leave the pension in the government plan, or accept the transfer limit, and use an RRSP.

> [!trap] Confusing it with a designated plan
> The two definitions differ. An IPP depends on the number of members and family ties, a [[Designated Plan|designated plan]] on who gets the pension credits. Most IPPs are both.
