---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fc1ac7fbd6d19b1efe6bdf46cd0a02e5b8e4b04330ed846a38c4aa448692015b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Post-Employment Benefit.md
---

A **Post-Employment Benefit** is a benefit an employer owes its employees after their employment ends, given in exchange for the service they rendered. Under IAS 19 the term covers retirement benefits, such as pensions and lump sums at retirement, and other benefits such as post-employment [[Life Insurance|life insurance]] and medical care.

It is one of four classes of employee benefit in IAS 19, and the class sets the accounting:

| Class | Examples | Accounting |
|---|---|---|
| Short-term employee benefits | Wages, and other benefits due within twelve months of the year of service | Undiscounted, as the service is given |
| Post-employment benefits | Pensions, retiree medical care and life insurance | Earned over service, with remeasurements outside profit or loss |
| Other long-term employee benefits | Long-service leave, long-term disability benefits | Measured the same way, with every change in profit or loss |
| Termination benefits | Severance offered to end employment | When the employer can no longer withdraw the offer, or earlier with a related restructuring cost |

A benefit owed because employment ended early is a termination benefit, since the end of employment gives rise to it rather than past service.

## Defined contribution and defined benefit plans

In a [[Defined Contribution Plan|defined contribution plan]], the employer's obligation is limited to what it agrees to contribute. The employee bears the investment risk and the risk that the benefit falls short, and the employer's expense is the contribution for the year.

In a defined benefit plan, the employer owes the promised benefit. It bears the risk that the benefit costs more than expected or that investments earn less. Most retiree medical and life insurance promises are of this kind, often with no assets set aside.

## The defined benefit obligation

IAS 19 measures the obligation with the [[Projected Unit Credit Method|projected unit credit method]]. When the full benefit depends on reaching a date of eligibility, it is spread evenly over the service that earns it, and the defined benefit obligation is

> $$\text{DBO} = \text{PV} \times \frac{s}{S}$$

- $\text{PV}$ is the present value of the expected future benefits, with allowance for mortality, turnover and, for medical care, cost trend.
- $s$ is the service already given within the attribution period.
- $S$ is the attribution period. It starts when service first leads to a benefit and ends when further service adds no material benefit.

The discount rate is the market yield at the reporting date on high-quality corporate bonds of similar currency and term. Government bond yields are used where there is no deep market in corporate bonds.

The amount on the balance sheet is

> $$\text{Net liability} = \text{DBO} - \text{fair value of plan assets}$$

> [!example]- What is the defined benefit obligation for this employee's retiree life insurance? {Example}
> An employer pays $\$50{,}000$ on the death of a retired employee who retired with at least 15 years of service at 55 or later. An employee aged 47, hired at 40, will qualify at 55. The present value of the expected benefit is $\$9{,}000$, and there are no plan assets.
>
> > [!answer]-
> > - All 15 years from hire to 55 are needed to qualify, and service after 55 adds nothing, so $S = 15$ years.
> > - The employee has given $s = 7$ years.
> > - $\text{DBO} = 9{,}000 \times 7/15 = \$4{,}200$, which is also the net liability.
> > - Each further year of service adds $9{,}000/15 = \$600$ before interest.

## The cost for the year

The change in the net liability is reported in three parts:

- Service cost is the obligation earned by the year's service, plus any change from a plan amendment. It goes to profit or loss.
- Net interest is the discount rate applied to the net liability at the start of the year. It goes to profit or loss.
- Remeasurements are the gains and losses from experience and from changes in assumptions, and the return on assets above the interest already counted. They go to other comprehensive income.

> [!example]- How do these changes split between profit or loss and other comprehensive income? {Example}
> A plan with no assets has a net liability of $\$4.0$ million at the start of the year and a discount rate of 5%. Service cost is $\$0.30$ million and benefits of $\$0.25$ million are paid at the end of the year. The liability at the end of the year is $\$4.55$ million.
>
> > [!answer]-
> > - Net interest is $0.05 \times 4.0 = 0.20$ million.
> > - The expected closing liability is $4.0 + 0.30 + 0.20 - 0.25 = 4.25$ million.
> > - The remeasurement is a loss of $4.55 - 4.25 = 0.30$ million, in other comprehensive income.
> > - Profit or loss bears $0.30 + 0.20 = 0.50$ million.

## Issues for employers, employees and governments

Employers provide these benefits to compete for employees, to reward long service, under union agreements, or because they always have. Their cost rises with longer lives, [[Medical Cost Trend|medical inflation]], low discount rates and cuts in government programs that move costs to employer plans.

[[Adverse Selection|Selection]] matters when retirees choose whether to join and pay part of the cost. Those who expect high claims are more likely to stay, so the average cost of the members who remain rises.

An employer can reduce the obligation by raising eligibility requirements, capping its share, or replacing an open-ended promise with a fixed yearly amount. Each of these moves risk to the retiree. The plan's wording, past practice and collective agreements limit what can be changed for people who have already earned the benefit.

The actuary's assumptions must be unbiased and consistent with each other. A trend rate and a discount rate that rest on different views of inflation are not. [[Retiree Health Care]] sets out the assumptions for medical benefits.

> [!trap] Attributing the benefit over the whole career
> Attribution stops when further service adds no material benefit. In the first example, spreading the cost to an expected retirement at 62 would give $9{,}000 \times 7/22 = \$2{,}864$ and understate the obligation.
