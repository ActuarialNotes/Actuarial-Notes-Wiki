---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f2f3c6bad456cd0ad6c857aa49a2d045c07070ae81dedbbf3d24b4869f16d743
  sources:
    - "SOA Research Institute, Calculated Risk: Driving Decisions Using the 5/50 Research (Jan 2025), sections 1-4, pp.5-43, sha256:f06ba62a93a158f8962d1c1f5749b148a38944c88aa46ccc6f48c710340fde09 — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/calculated-risk-driving.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Total Risk Analysis.md
---

A **Total Risk Analysis** (TRA) is a method of measuring the chance and the size of a gap between a health plan's budget and its actual claims, counting both the uncertainty in the forecast and the random variation in claims. A usual experience rate gives one expected cost. A TRA gives a range of possible expected costs, a probability for each, and the risk that remains under each one. **Total risk** has two parts:

1. **Projection risk.** The expected cost is itself wrong.
    - **Starting value risk.** The experience used is a sample, so its average differs from the true average.
    - **Assumption risk.** Trend, benefit changes, aging or service mix turns out differently from what was assumed.
    - **Model risk.** The model does not describe reality.
2. **Random variation risk.** The expected cost is right, but actual claims differ from it by chance.

A risk measure for the plan, such as the probability of exceeding the budget, is its average over the scenarios for the expected cost:

> $$\text{Total risk} = \sum_s p_s\, e_s$$

- $p_s$ is the probability of scenario $s$ for the expected claim cost.
- $e_s$ is the risk measure if scenario $s$ is true, from random variation alone.

> [!example]- What is this plan's chance of exceeding its budget, and how much is missed by looking at the best estimate alone? {Example}
> A plan covers 10,000 members. The best estimate of claims is $\$600$ per member per month (PMPM), and the budget adds a 3% margin. The coefficient of variation of one member's yearly claims is 4. The actuary sets five scenarios:
>
> | Scenario | 1 | 2 | 3 | 4 | 5 |
> | --- | ---: | ---: | ---: | ---: | ---: |
> | Probability | 5% | 20% | 50% | 20% | 5% |
> | Expected PMPM | \$555 | \$580 | \$600 | \$622 | \$650 |
>
> > [!answer]-
> > - The budget is $600 \times 1.03 = \$618$.
> > - The standard deviation of the group's average is $4/\sqrt{10{,}000} = 4\%$ of the scenario's expected cost.
> > - In scenario 4 the standard deviation is $0.04 \times 622 = \$24.88$. The chance of exceeding the budget is $1 - \Phi\big((618 - 622)/24.88\big) = 56.4\%$, and the expected excess is $618 - 622 = -\$4$.
> >
> > | Scenario | Expected excess (shortfall) | Chance of exceeding budget |
> > | --- | ---: | ---: |
> > | 1 | \$63 | 0.2% |
> > | 2 | \$38 | 5.1% |
> > | 3 | \$18 | 22.7% |
> > | 4 | (\$4) | 56.4% |
> > | 5 | (\$32) | 89.1% |
> > | Weighted | \$17.35 | **28.1%** |
> >
> > - The best estimate alone gives 22.7%, because it leaves out projection risk. The full analysis gives 28.1%.

## Steps

1. **Choose a claim cost distribution** for the members, with its mean and [[Coefficient of Variation|coefficient of variation]].
2. **Build the projection risk table**, a set of scenarios for the expected PMPM with a probability for each.
3. **Choose the risk measures.** Common ones are the expected excess or shortfall, the chance of exceeding the budget, and the chance of exceeding it by a stated amount.
4. **Build the TRA table.** Calculate each measure in every scenario, then weight by the probabilities.

## Random variation in a scenario

A group's average claim is the mean of many members' claims, so by the [[Central Limit Theorem]] it is close to [[Normal Distribution|normal]] for a large group:

> $$\text{Standard deviation} = \mu_s \times \frac{CV}{\sqrt{n}}$$

> $$P(\text{exceed}) = 1 - \Phi\!\left(\frac{B - \mu_s}{\text{Standard deviation}}\right)$$

- $\mu_s$ is the expected claim cost in scenario $s$.
- $CV$ is the coefficient of variation of one member's annual claims.
- $n$ is the average number of members.
- $B$ is the budget.
- $\Phi$ is the standard normal distribution function, NORM.S.DIST in a spreadsheet.

Four times as many members halves the random variation. It does nothing for a trend assumption that is too low, so projection risk is the larger part of the total in a big group.

## Reducing the risk

The added amount in the budget is a [[Margin for Adverse Deviations|provision for adverse deviation]] (PAD). It is one of several ways to lower the risk:

| Action | What it reduces |
| --- | --- |
| Add a larger margin to the budget | The chance of exceeding the budget, at a higher price |
| Use more years of experience, or credibility with a benchmark | Starting value risk |
| Study trend and expected changes, or ask the administrator for a trend guarantee | Assumption risk |
| Buy stop-loss insurance | Random variation, since large claims are capped |
| Cover more members | Random variation |

> [!example]- In the first example, what does raising the margin from 3% to 5% achieve? {Example}
> - The budget becomes $600 \times 1.05 = \$630$.
> - The chances in the five scenarios become 0.0%, 1.6%, 10.6%, 37.4% and 77.9%.
> - Weighted by probability, the chance of exceeding the budget falls from 28.1% to 17.0%.
> - The cost is $\$12$ PMPM, or $12 \times 12 \times 10{,}000 = \$1{,}440{,}000$ a year that the employer must set aside.

## Why large claims matter

Health costs are concentrated. In 2017, the 5% of members with the highest costs made up 63% of spending in commercial plans. The share is stable from year to year, which makes the coefficient of variation usable for the coming year. A few large claimants create most of the random variation, and a group too small to have a stable number of them can't be judged by its average.

The method has limits. It treats members as independent, uses average membership, and relies on the normal approximation, which is weak for a small group. It leaves out a catastrophe such as a pandemic unless a scenario is added for it.

> [!trap] Using the best estimate's standard deviation in every scenario
> The standard deviation is a percentage of the scenario's own expected cost. Scenario 5 uses $0.04 \times 650 = \$26$, not $0.04 \times 600 = \$24$.
