---
aliases:
  - Premium-to-Income Ratio
  - Affordability of Insurance
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:373f4834531fc654d82dbbae661ef0e790c2413411c106dfaa75721111e40c3a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Affordability.md
---

**Insurance Affordability** is whether a household can pay the premium for a coverage without undue hardship. It is usually measured by the premium-to-income ratio, the premium as a share of the household's after-tax income:

> $$\text{Premium-to-Income Ratio} = \frac{\text{Annual Premium}}{\text{After-Tax Household Income}}$$

A coverage is called unaffordable for a household when its ratio is above a chosen threshold.

> [!example]- A household with an after-tax income of $\$50{,}000$ is quoted $\$1{,}200$ a year for flood coverage. Is it affordable at a 1.8% threshold? {Example}
> - The ratio is $1{,}200 / 50{,}000 = 2.4\%$.
> - That is above 1.8%, so the coverage is unaffordable for this household.

## Affordability thresholds

[[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026)|Bourdeau-Brien et al. (2026)]], studying a flood insurance program for Canada, sort the premium-to-income ratio into five categories:

| Category | Premium-to-income ratio |
| :--- | :--- |
| Very reasonable | Up to 0.5% |
| Reasonable | 0.5% to 1.0% |
| Neutral | 1.0% to 1.8% (printed 1.05–1.8%) |
| Expensive | 1.8% to 3.0% |
| Very expensive | 3.0% and above |

They deem premiums above 1.8% of after-tax income unaffordable. The threshold comes from the United Kingdom's [[Flood Re]], which uses a 1.8% ratio of premium to median income to set its maximum premium. Household income was estimated from the 2021 Census median after-tax income of each dissemination area.

Under a [[Risk-Based Premium|risk-based premium]] with no deductible or limit, they found flood insurance affordable for over 95% of Canadian households and unaffordable for 3.2%. For high and very-high risk properties, the mean ratio was 5.4%.

## Subsidies and premium caps

Two ways to bring premiums under the threshold, both tested by Bourdeau-Brien et al., are:

- **A progressive subsidy**: the government reimburses 25% of the part of the premium between 1.5% and 2% of after-tax income, 50% of the part between 2% and 2.5%, 75% of the part between 2.5% and 3%, and 90% of the part above 3%.
- **A premium cap**: no premium above 3% of the median national after-tax household income of $\$73{,}000$, or $\$2{,}190$.

Each cost the government over $\$1$ billion a year in their baseline scenario.

> [!example]- What does the progressive subsidy pay on the $\$1{,}200$ premium of the household above? {Example}
> - At an income of $\$50{,}000$, 1.5% is $\$750$, 2% is $\$1{,}000$ and 2.5% is $\$1{,}250$.
> - The part between $\$750$ and $\$1{,}000$ is $\$250$, reimbursed at 25%: $\$62.50$.
> - The part between $\$1{,}000$ and $\$1{,}200$ is $\$200$, reimbursed at 50%: $\$100$.
> - The subsidy is $62.50 + 100 = \$162.50$, so the household pays $\$1{,}037.50$, a ratio of 2.1%.

> [!trap] Using total income in place of after-tax income
> The thresholds are set on after-tax income. The same premium is a smaller share of total income, so measuring against it makes coverage look more affordable than the threshold intends. Bourdeau-Brien et al. name the choice of income measure as one of their study's limits.
