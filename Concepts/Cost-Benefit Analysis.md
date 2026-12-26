---
aliases:
  - Cost Benefit Analysis
  - Benefit-Cost Analysis
  - Benefit-Cost Ratio
  - Net Benefit-Cost Ratio
  - nBCR
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c99ffe7698c30d190c7934f472a9a053a160bd99504386a9a3c971120948e46f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cost-Benefit Analysis.md
---

A **Cost-Benefit Analysis** is the comparison of the costs and benefits of an investment, measured in money over its lifetime, to decide whether it is worth making and which of several options to choose. For flood protection, [[Combatting Canada's Rising Flood Costs (IBC - 2018)|Combatting Canada's Rising Flood Costs]] asks that natural and grey (engineered) infrastructure options be measured through one cost-benefit lens, counting their financial, environmental and social costs and benefits. It calls that full count a total economic value (TEV) assessment.

Once the benefits $B_t$ and costs $C_t$ in each year $t$ of a project expected to last $T$ years are in money, its [[Net Present Value|net present value]] at the [[Discount Rate|discount rate]] $r$ is

> $$\text{NPV} = \sum_{t=0}^{T} \frac{B_t - C_t}{(1+r)^t}$$

- The costs and benefits are discounted at the same rate.

A project whose NPV is zero or less may not be justified. Among the options, those with the highest NPV, natural or grey, are considered first.

The costs include the capital to build the project, the operation and maintenance over its life cycle, and the opportunity cost of the land: the development charges and property taxes given up when a project replaces housing, or the crop income given up on farmland.

## Net benefit-cost ratio

The report also measures a project by its net present value per dollar of capital spent. The net benefit-cost ratio is

> $$\text{nBCR} = \frac{\text{NPV}}{\text{Total Capital Expenditure}}$$

The UK Treasury's value-for-money guidance, which the report cites, regards a project with an nBCR between 2 and 4 as "high" value for money and one above 4 as "very high".

> [!example]- What is the Pelly's Lake wetland's net benefit-cost ratio at each discount rate? {Example}
> The Pelly's Lake water retention wetland in Manitoba cost $\$1{,}017{,}183$ to build (land and civil works). Its yearly benefits of $\$449{,}540$ less its yearly operating costs of $\$125{,}000$ give net benefits of $\$324{,}540$ a year. Over a 20-year life cycle its NPV was:
>
> | Discount rate | NPV ($) |
> | :--- | ---: |
> | 3% | 3,700,148 |
> | 4% | 3,262,905 |
> | 5% | 2,883,146 |
>
> > [!answer]-
> > - At 3%, the nBCR is $3{,}700{,}148 / 1{,}017{,}183 = 3.64$.
> > - At 4%, it is $3{,}262{,}905 / 1{,}017{,}183 = 3.21$.
> > - At 5%, it is $2{,}883{,}146 / 1{,}017{,}183 = 2.83$.
> > - Every ratio is between 2 and 4, so the project is "high" value for money at any of the three rates.

## Choosing the discount rate

A wetland may cost the most before it is built and take five to 10 years to give its hydrologic benefits, while a dam built for flood mitigation lasts 50 years on average before it needs upgrades and major maintenance. Because the costs and benefits fall at different times, the discount rate is a critical input to the NPV. The report cites Canada's estimated social time preference rate of 3% for natural infrastructure. It notes that discounting is controversial for natural assets, because it reduces the weight of events far in the future and of the welfare of future generations.

## Accounting for uncertainty

Assumptions about climate change, land use and how an ecosystem performs all move the NPV. The report describes a Monte Carlo simulation as an emerging practice: each uncertain input is drawn from a probability distribution, many times, to give a probability distribution for the NPV rather than one figure.

> [!trap] Leaving out the benefits only one option gives
> A pond and a stormwater storage tank may hold the same water, but only the pond also gives habitat for aquatic species, biodiversity and aesthetic benefits. A comparison that counts only the flood benefit leaves these out and favours the grey option. Count every option's [[Ecosystem Service|ecosystem services]], or say which were left out.
