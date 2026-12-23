---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9ab97cd5c57a6a8c064c54f4b68467d66f941058b01940ad8cb7b57f1ebd9da8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarially Adjusted Historical Control Methodology.md
---

The **Actuarially Adjusted Historical Control Methodology** is a way to measure the savings from a [[Care Management Program|care management program]]. It compares the cost of a chronic population in the program's year with the cost of the same kind of population before the program, trended to that year.

The savings per member per month (PMPM) are

> $$\text{Savings} = C_B\,(1 + T) - C_M$$

- $C_B$ is the PMPM cost of the measured population in the baseline period.
- $C_M$ is its PMPM cost in the measurement period.
- $T$ is the trend that would have occurred without the program, taken from an index population that the program does not touch.

The index population is usually the members with none of the program's conditions, and $T$ is their non-chronic [[Medical Cost Trend|trend]]. Total savings are the PMPM savings times the member months of the measurement period.

> [!example]- What are the savings and ROI of this program? {Example}
> The chronic population cost $\$620$ PMPM in the baseline year and $\$635$ in the program's first year, when it had 36,000 member months. The non-chronic trend is 5%. The program costs $\$12$ per chronic member per month.
>
> > [!answer]-
> > - The expected cost is $620 \times 1.05 = \$651$.
> > - Savings are $651 - 635 = \$16$ PMPM, or $16 \times 36{,}000 = \$576{,}000$.
> > - The program costs $12 \times 36{,}000 = \$432{,}000$.
> > - The gross [[Return on Investment|ROI]] is $576{,}000/432{,}000 = 1.33$.

## Choosing the populations

All eligible members are split into chronic and non-chronic by objective criteria, such as diagnosis and drug codes. The same criteria are used in both periods. The method therefore compares two populations defined in the same way, and the members can differ. For this reason it is not a [[Study Design|cohort study]], which follows the same people through time.

The managed population is everyone the program is offered to. The measured population is the part of it used to calculate savings. These members are commonly left out of it:

- Members in hospice, a nursing home or another institution, who are not suitable for the program.
- Members managed by another vendor, such as a mental health program.
- Members whose claims jump sharply or are so large that they would dominate the average, such as transplant and kidney failure patients.
- Members just identified as chronic, whose cost is high because of the event that identified them and tends to fall afterwards.

The method relies on equivalence between the baseline and measurement populations. Using the same criteria in both periods supports it, but a change in the mix of members can break it.

## Choosing the trend

The chronic population's own trend already includes the effect of the program, so it can't be used. The non-chronic trend is exposed to the same prices and contracts and is not affected by the program. Two adjustments are common:

- The trend is risk adjusted when the average risk of the index population changes.
- If two or three years of data before the program show that chronic and non-chronic trends differ, that relationship is applied to the non-chronic trend.

> [!example]- What trend should be used if the non-chronic population became older and sicker? {Example}
> Non-chronic cost rose from $\$300$ to $\$315$ PMPM, a raw trend of 5%. The average risk score rose from 1.02 to 1.05.
>
> > [!answer]-
> > - Cost per unit of risk was $300/1.02 = 294.12$ and is now $315/1.05 = 300.00$.
> > - The risk-adjusted trend is $300.00/294.12 - 1 = 2.0\%$.
> > - Using 5% would credit the program with three points of trend that came from the index population's rising risk.

## Adjusting for a change in mix

If the shares of high- and low-risk members change, the baseline is reweighted to the measurement period's mix. The savings from the program are then

> $$\text{Savings} = (1 + T)\sum_k w_k^{M}\, C_k^{B} - \sum_k w_k^{M}\, C_k^{M}$$

- $w_k^{M}$ is the share of member months in risk group $k$ in the measurement period.
- $C_k^{B}$ and $C_k^{M}$ are the group's PMPM costs in the baseline and measurement periods.

> [!example]- How much of the apparent savings comes from a change in mix? {Example}
> The trend is 6%.
>
> | Risk group | Baseline share | Baseline PMPM | Measurement share | Measurement PMPM |
> | :--- | ---: | ---: | ---: | ---: |
> | High | 20% | $\$2{,}500$ | 17% | $\$2{,}600$ |
> | Low | 80% | $\$300$ | 83% | $\$315$ |
>
> > [!answer]-
> > - The unadjusted baseline is $0.20(2{,}500) + 0.80(300) = \$740$, and it trends to $\$784.40$.
> > - Measurement cost is $0.17(2{,}600) + 0.83(315) = \$703.45$, so apparent savings are $\$80.95$ PMPM.
> > - The reweighted baseline is $0.17(2{,}500) + 0.83(300) = \$674$, and it trends to $\$714.44$.
> > - Savings within the risk groups are $714.44 - 703.45 = \$10.99$ PMPM.
> > - The other $\$69.96$ is the change in mix. It counts as program savings only if the program is what moved members to low risk.

## Measuring savings from admissions

When the program aims to prevent admissions, the savings can be measured from [[Utilization|utilization]]:

> $$\text{Savings PMPM} = \frac{\big[u_B\,(1 + T_u) - u_M\big] \times c}{12{,}000}$$

- $u_B$ and $u_M$ are admissions per 1,000 members a year in the two periods.
- $T_u$ is the utilization trend.
- $c$ is the cost per admission in the measurement period.

This gives the same answer as the cost formula only when the baseline cost per admission, trended, equals the actual cost per admission.

> [!example]- What does this program save on admissions? {Example}
> Chronic members had 180 admissions per 1,000 in the baseline year and 176 in the measurement year. Utilization trend is 3% and an admission costs $\$14{,}000$. There are 24,000 chronic members.
>
> > [!answer]-
> > - The expected rate is $180 \times 1.03 = 185.4$ per 1,000.
> > - The program prevented $185.4 - 176 = 9.4$ per 1,000, or $225.6$ admissions.
> > - Savings are $225.6 \times 14{,}000 = \$3.16$ million, or $9.4 \times 14{,}000/12{,}000 = \$10.97$ PMPM.

## When members are identified

A member can be classified each year by status in that year, or all years can use the status found at the end. The second is retrospective identification. It moves the earlier claims of newly chronic members out of the non-chronic group, so it changes the baseline and the trend together.

> [!example]- How does the identification rule change the savings here? {Example}
> The figures are PMPM costs. Group B became chronic in year 2.
>
> | Group | Members | Year 1 | Year 2 |
> | :--- | ---: | ---: | ---: |
> | A: chronic in both years | 100 | $\$900$ | $\$880$ |
> | B: chronic in year 2 only | 20 | $\$500$ | $\$700$ |
> | C: never chronic | 880 | $\$200$ | $\$212$ |
>
> > [!answer]-
> > - Chronic cost in year 2 is $(100 \times 880 + 20 \times 700)/120 = \$850$ under either rule.
> > - By each year's status, the non-chronic group in year 1 is B and C, at $\$206.67$. The trend is $212/206.67 - 1 = 2.58\%$.
> > - The chronic baseline is A alone, so savings are $900 \times 1.0258 - 850 = \$73$.
> > - By retrospective status, the non-chronic group is C alone and the trend is 6%.
> > - The baseline is A and B, at $\$833.33$, so savings are $833.33 \times 1.06 - 850 = \$33$.
> > - Neither rule is agreed to be right, so the result is best reported as a range.

> [!trap] Applying one year's trend to a two-year gap
> The baseline need not be the year just before the measurement period. If it is two years earlier, the trend has to cover both years.
