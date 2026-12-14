---
aliases:
  - Take-Up
  - Take-Up Rate
  - Insurance Take-Up Rate
  - Market Participation
  - Insurance Penetration
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b23e13e9e3fab084c929cba9cb935f3192f9b02d9fd4e18d3079a5fa6618f2a6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Take-Up.md
---

**Insurance Take-Up** is the share of the households in a group that have bought a given cover, such as [[Overland Flood Coverage|overland flood coverage]]. It differs from availability: a household may be eligible for a cover and not buy it.

For a group of households, the take-up rate is

> $$\text{Take-up rate} = \frac{\text{Number of insured households in the group}}{\text{Number of households in the group}}$$

[[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026)|Bourdeau-Brien et al. (2026)]] measure participation with this ratio for the households at very high flood risk, the top 1% of the distribution of average annual loss.

> [!example]- In a ward of 2,400 homes, 2,100 are eligible for overland flood coverage and 1,512 have bought it. What are the eligibility and take-up rates? {Example}
> - The eligibility rate is $2{,}100 / 2{,}400 = 87.5\%$.
> - The take-up rate over all homes is $1{,}512 / 2{,}400 = 63\%$.
> - Among the eligible homes it is $1{,}512 / 2{,}100 = 72\%$.
> - The two take-up rates differ, so a take-up rate is reported with its denominator.

## Take-up in Canada

Overland flood insurance was largely unavailable to Canadian homeowners before 2013. [[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC's 2026 market report]], drawing on its 2024 Flood Survey, reports that about 94% of residential properties are now eligible and that take-up rose from about 26% in 2017 to more than 70% in 2023. The survey's respondents represent nearly 70% of the personal property market by revenue, scaled up to the full market. The report reads the rise as reflecting both wider availability and a growing awareness of flood risk, while noting that 62% of Canadians in a Leger survey were not concerned about flooding in their home or community.

## Why take-up matters to a flood program

Bourdeau-Brien et al. give two reasons. High participation gives a more diverse pool of insured households, so insurers can predict claims with smaller safety margins. It also lowers governments' reliance on disaster relief after a flood. A cover that only high-risk households buy suffers [[Adverse Selection|adverse selection]].

Take-up trades off against the program's other aims. The paper tested three participation scenarios against full participation under fully [[Risk-Based Premium|risk-based premiums]]:

| Scenario | Take-up, very high risk (%) | Residual risk (%) | Mean premium-to-income ratio, high risk (%) |
| :--- | ---: | ---: | ---: |
| Full participation | 100.0 | 0.0 | 5.4 |
| Each household buys with probability 80% | 80.0 | 20.0 | 5.4 |
| Very-high-risk households excluded | 80.0 | 41.1 | 3.0 |
| No purchase when the premium is very expensive | 51.9 | 61.3 | 1.4 |

Residual risk is the share of all flood losses left uninsured. Excluding households improves [[Insurance Affordability|affordability]] among those insured but leaves more loss uninsured, part of the [[Protection Gap|protection gap]].

> [!trap] Reading a rise in take-up as a closed gap
> A take-up rate counts households, not losses. IBC's take-up passed 70% while about 2% of residential properties still account for 57% of potential flood losses. A high overall rate can sit beside low take-up, or no eligibility, among the few properties that carry most of the risk.
