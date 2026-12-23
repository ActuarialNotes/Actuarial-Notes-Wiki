---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4d1816e2f9f27ca1cd1a01c1021be840f71195ec4713f6b4aad18bee79eabd89
  sources:
    - "Milliman, Economic capital modeling: Practical considerations (2025), sections 3-6, pp.6-27, sha256:cf8db6622ed923bcf78ab88cef466b114c73638ed3876d77b3ec83d0f9b4e592 — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/PDFs/2025-Articles/2-5-25_0183LF_Economic-Capital-Modeling_Practical-Consideration.pdf"
    - "SOA CFE 101 curated past exam solutions, pp.53-59, sha256:48546a0b7e15397bbf5ba4fb3ff75ca216438fe489e42b285ae2b386311a6ff1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Economic Capital Model.md
---

An **Economic Capital Model** is the model an insurer builds to estimate its [[Economic Capital|economic capital]]: it describes how the insurer's own risks could reduce its net worth, combines them, and reads the capital needed from the result. A regulator's formula applies the same factors to every insurer. An economic capital model reflects one insurer's view of its own risks.

Building one means making these choices, in roughly this order:

1. **Purpose.** Decide what the results will be used for, such as limits, pricing or capital planning.
2. **Risks.** List the material risks, and what drives each one.
3. **Balance sheet.** Decide how assets and liabilities are valued, often at market-consistent values.
4. **Horizon.** Choose one year, or the full run-off of the liabilities.
5. **[[Risk Measure|Risk measure]] and confidence level.** Choose, for example, a 99.5% value at risk or a 99% tail value at risk.
6. **Method for each risk.** Choose from the three below.
7. **Aggregation.** Combine the risks.
8. **Validation.** Test the model before its results are used.

## Modelling each risk

| Method | How it works | Suits | Weakness |
| --- | --- | --- | --- |
| Factor | A fixed factor times an exposure, such as premium | Small or simple risks | Doesn't adapt to the insurer's own risk |
| Shock | Revalue the balance sheet after one severe change | Risks with one main driver | One scenario may miss the worst combination |
| Stochastic simulation | Simulate many scenarios for the drivers, and take the risk measure of the losses | Guarantees, options and drivers that interact | Costly, needs more assumptions and is harder to explain |

A full model covers three sources of loss within each risk:

- **Volatility** is random variation around a correct assumption. It shrinks, relative to size, as a block of independent policies grows.
- **Uncertainty** is the chance that the assumption or the model is wrong, in its level or its trend. Adding policies doesn't reduce it.
- **Extreme events** are rare common causes, such as a pandemic, that the data may not contain.

> [!example]- Which method would you use for each of these risks? {Example}
> A mid-sized life insurer has a small modelling team. Its risks are minimum return guarantees on variable annuities, mortality on a large block of term insurance, and a small book of mortgages.
>
> - The guarantees: stochastic simulation. The cost depends on the path of the market and on how policyholders react.
> - Mortality: a shock to the level and trend, plus a pandemic shock. The block is large, so volatility matters less than a wrong assumption.
> - The mortgages: a factor. A more detailed model would cost more than the accuracy is worth.

## Combining the risks

With a correlation matrix, the total for risks with separate capital amounts $C_i$ is

> $$C = \sqrt{\sum_i \sum_j \rho_{ij}\, C_i\, C_j}$$

- $\rho_{ij}$ is the correlation between risks $i$ and $j$, with $\rho_{ii} = 1$.

> [!example]- How much does the total depend on the assumed correlation? {Example}
> The separate capital amounts are $\$300$ million for market risk, $\$200$ million for insurance risk and $\$80$ million for operational risk. The same correlation $\rho$ applies to every pair.
>
> | $\rho$ | Total capital | Diversification benefit |
> | ---: | ---: | ---: |
> | 0% | $\$369$ million | $\$211$ million |
> | 25% | $\$432$ million | $\$148$ million |
> | 50% | $\$486$ million | $\$94$ million |
> | 100% | $\$580$ million | $\$0$ |
>
> - At 25%, the total is $\sqrt{300^2 + 200^2 + 80^2 + 2(0.25)(300 \times 200 + 300 \times 80 + 200 \times 80)} = \sqrt{186{,}400} = 431.7$.
> - Moving from 25% to 50% adds $\$54$ million, about 13%, with no change in any single risk.
> - Correlations are hard to estimate, so the report should show this sensitivity.

A correlation matrix is simple and easy to explain, but it assumes the dependence is linear. A [[Copula|copula]], or simulating all the risks together, can let risks move together more strongly in extreme events. Both need more data and judgment.

## Data, parameters and validation

- **Data.** Extreme losses are rare, so internal data is often thin. External data has to be adjusted for differences in size and controls.
- **[[Parameter Risk]].** Test how the capital changes when a key parameter moves by a plausible amount.
- **[[Model Risk]].** Keep an inventory, control changes and document the limits of the model.
- **[[Model Validation]].** Someone who didn't build the model checks its data, assumptions and results. Back-testing compares past predictions with what happened.

Fewer risk drivers, and simple functions that stand in for a full revaluation, keep the running time acceptable. They add an approximation that must be checked.

## Using the results

A model used only for a yearly report is rarely trusted. The insurer gains when the same results feed:

- [[Risk Limit|limits]] and the [[Risk Profile|risk profile]]
- hedging and reinsurance decisions
- pricing, through the cost of the capital a product needs
- [[Risk Capital#Allocating risk capital|capital allocation]] and [[Risk-Adjusted Performance|risk-adjusted performance]]

Units should be measured on one consistent basis. If one unit's capital is a 99.5% value at risk over a year and another's is a 95% run-off measure, their returns on capital can't be compared.

> [!trap] Reading precision into the number
> The result is an estimate far in the tail, where there is little data. Two sensible teams can differ widely. Report a range, name the assumptions that move it most, and don't change a strategy because of a difference smaller than the model's own error.
