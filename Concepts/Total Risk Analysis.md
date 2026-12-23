---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4907dbe444095ee2177e86a90361319eb2be4333f422d72bea6fe13f98dd280a
  sources:
    - "Calculated Risk: Driving Decisions Using the 5/50 Research (SOA Research Institute, January 2025), pp. 10-14 (steps, Eq. 1.1, limits), 31-41 (case study), 42-43 — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/calculated-risk-driving.pdf (sha256 f06ba62a93a158f8962d1c1f5749b148a38944c88aa46ccc6f48c710340fde09)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Total Risk Analysis.md
---

A **Total Risk Analysis** (TRA) is a way to measure the whole risk in a decision that rests on a projected cost, by combining the risk that the projection is wrong with the random variation of actual claims around it. The Society of Actuaries Research Institute sets it out for health care costs, with cost per member per month (PMPM) as the projected figure.

The total risk averages a risk measure over every value the true expected cost might have, so it is

> $$\text{Total Risk} = \int e(x)\,p(x)\,dx \approx \sum_i e(x_i)\,p_i$$

- $x$ is a candidate value of the true expected cost.
- $p(x)$ is the probability density of that value, which carries the projection risk. In the sum, $p_i$ is the probability of scenario $i$.
- $e(x)$ is the risk measure when the true expected cost is $x$, such as the probability of exceeding the budget. It carries the random variation.

> [!example]- What is the chance that this group's claims exceed the budget? {Example}
> A plan has 20,000 members and a best estimate of $\$500$ PMPM. Its budget is $\$530$. The coefficient of variation of a member's cost is 4.7. The actuary gives the true expected cost a 20% chance of being $\$470$, a 60% chance of being $\$500$ and a 20% chance of being $\$530$.
>
> > [!answer]-
> > - At $\$500$ the standard deviation of the group's PMPM is $4.7(500)/\sqrt{20{,}000} = \$16.62$, so the chance of exceeding $\$530$ is 3.6%.
> > - At $\$470$ the same calculation gives about 0.0%, and at $\$530$ it gives 50%.
> > - The total is $0.20(0.000) + 0.60(0.0355) + 0.20(0.500) = 12.1\%$.
> > - Looking at random variation alone would have given 3.6%.

## The two risks

**Projection risk** is the risk of missing the expected cost. It comes from the starting value and assumptions of the projection ([[Parameter Risk|parameter risk]]) and from its method ([[Model Risk|model risk]]).

**Random variation risk** is the [[Process Risk|process risk]] that remains when the expected cost is right. By the [[Central Limit Theorem|central limit theorem]], a large group's PMPM is roughly normal around the expected cost, with standard deviation

> $$\sigma = \frac{\text{CV} \times \mu}{\sqrt{n}}$$

- $\text{CV}$ is the [[Coefficient of Variation|coefficient of variation]] of one member's cost.
- $\mu$ is the expected cost.
- $n$ is the average number of members.

A larger group has less random variation. The Institute's case study uses the same formula for the risk in the projection's starting value, so that part of projection risk also falls with size. The risk in the assumptions, such as the [[Medical Cost Trend|trend]], is measured separately.

## Steps

1. Choose a distribution of cost per member, which gives the random variation.
2. Build the projection risk table: a set of scenarios for the expected cost, each with a probability.
3. Calculate the risk measures in each scenario, such as the expected excess over budget.
4. Combine them in the TRA table, weighting each scenario by its probability.

## Using the result

The table can show the risk at several budget levels. An employer can see how much a higher margin lowers the chance of a shortfall. In the case study, the actuary also recommends a trend guarantee, under which the plan's administrator gives back some or all of its fees if the trend passes a set level, and stop-loss insurance to reduce the variance.

The method treats the group as a random sample of its population. The normal approximation can be poor for a small group, whose distribution may be skewed. Risks such as damage to reputation are left out unless the analyst can put a value on them.

> [!trap] Treating the best estimate as certain
> A calculation based only on the spread of claims around the best estimate leaves out projection risk. In the example it would have put the chance of a shortfall at 3.6% instead of 12.1%.
