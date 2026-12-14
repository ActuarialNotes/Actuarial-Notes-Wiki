---
aliases:
  - DA
  - Dissemination Areas
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6c797247aa146afde8dd10ae8910a55d01208fbf5ddcd0fc59d9bda5597ff4f5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Dissemination Area.md
---

A **Dissemination Area** (DA) is a small, relatively stable geographic unit of the Canadian census, made of one or more adjacent dissemination blocks, with an average population of 400 to 700. It is the smallest standard area for which all census data are released. The census areas used beside it are:

1. **Dissemination block**: the unit dissemination areas are built from.
2. **Dissemination area**: one or more adjacent blocks, 400 to 700 people on average.
3. **Census tract**: a small, relatively stable unit of under 10,000 people, found in census metropolitan areas and in census agglomerations with an urban core of 50,000 or more.

The 2021 census divided Ontario into 20,468 dissemination areas. Where Statistics Canada suppresses a DA's data for confidentiality or data quality, the Ontario Marginalization Index takes the figure from a larger area instead.

## Dissemination areas in flood studies

Flood and equity studies attach census data to each household or property through the dissemination area it lies in:

- The [[Marginalization Index|Ontario Marginalization Index]] scores every dissemination area on four dimensions of marginalization.
- [[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026)|Bourdeau-Brien et al. (2026)]] estimate a household's after-tax income as its dissemination area's 2021 census median, and judge the affordability of a flood premium by the ratio of premium to that income. Premiums above 1.8% of after-tax income are deemed unaffordable.

> [!example]- A home's flood premium is $\$1{,}500$, and its DA's median after-tax household income is $\$60{,}000$. Is the premium affordable? {Example}
> - The premium-to-income ratio is $1{,}500 / 60{,}000 = 2.5\%$.
> - That is above the 1.8% threshold, so the premium is deemed unaffordable for a household with the DA's median income.

> [!trap] Treating the DA's median as the household's income
> A DA's median income describes the area, and the households in it earn more and less. A premium that is affordable at the median can be unaffordable for the household that pays it. Use the smallest area available, which is the dissemination area for most census data.
