---
aliases:
  - Natural Assets
  - Natural Asset Valuation
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d5b99b220682e6f0a851658f94080d1c5b0d1802af86111de26b7a7abb1b29b5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Natural Asset.md
---

A **Natural Asset** is a part of nature, such as a wetland, woodland, watercourse or aquifer, that a local government relies on to provide a service it would otherwise build infrastructure for, such as managing stormwater. In Ontario, natural assets are one kind of green infrastructure asset, which O. Reg. 588/17 requires municipalities to include in their asset management plans.

Green infrastructure divides into three kinds:

1. **Natural** assets, found in nature, such as wetlands and woodlands.
2. **Enhanced** assets, designed to act like natural ones, such as street trees and stormwater management ponds.
3. **Engineered** assets, designs not found in nature, such as green roofs and permeable pavement.

A traditional or grey asset is a human-made asset that is not green infrastructure. A natural asset has no end of life or replacement schedule and is maintained indefinitely, unless it dies or is irreparably damaged.

## Replacement cost valuation

A natural asset is valued for a service at the cost of the engineered infrastructure that would provide the same service if the asset were lost. For stormwater, the service is measured by modelling the same storm with the asset, with the asset removed, and with ponds and other engineered measures added until they match what the asset did. The value of an asset of one land cover is then

> $$\text{Value} = \text{Rate} \times \text{Area}$$

- $\text{Rate}$ is the cost of the equivalent engineered infrastructure per square metre of that land cover.
- $\text{Area}$ is the asset's area in square metres.

The rate is the engineered cost of each catchment divided by its natural asset area, averaged over the catchments of the same land cover. The value is a capital cost only, without operating, maintenance or renewal costs.

> [!example]- At the Grindstone Creek rate of $\$200.02$ per m² for swamp, what is a 10-hectare swamp worth for stormwater management? {Example}
> - A hectare is $10{,}000$ m², so the swamp is $100{,}000$ m².
> - Its value is $200.02 \times 100{,}000 = \$20{,}002{,}000$, about $\$20$ million.

In the Grindstone Creek watershed, MNAI's rates were about $\$65$/m² for forest, $\$200$ for swamp, $\$203$ for marsh and $\$324$ for open water, and the watershed's natural assets totalled about $\$2.07$ billion for stormwater management.

## Co-benefits

A natural asset provides other services as well, such as recreation, erosion control, carbon sequestration and habitat. These are valued each year by value transfer: a published value per hectare of each land cover, from studies of other places, is applied to the asset's area. Carbon sequestration is valued as the tonnes of carbon a hectare takes up each year, converted to tonnes of CO₂e and priced at the price of carbon.

> [!example]- Forest sequesters 1.23 tonnes of carbon per hectare a year. At $\$50$ per tonne of CO₂e, what is 100 hectares of forest's annual carbon value? {Example}
> - One tonne of carbon is 3.667 tonnes of CO₂.
> - A hectare takes up $1.23 \times 3.667 = 4.51$ tonnes of CO₂e a year, worth $4.51 \times 50 = \$225.52$.
> - 100 hectares are worth $100 \times 225.52 = \$22{,}552$ a year.

> [!trap] A replacement cost is not the full value
> A replacement cost prices one service at what concrete would cost, and value transfer gives a minimum for the rest. Neither counts services that cannot yet be measured, so the totals are a floor, not the asset's whole value.

## Sources

- [[Grindstone Creek Natural Assets Management Project (MNAI - 2022)]], §3.5 to §3.8 and Appendix D.
- [[Hamilton Natural Assets Asset Management Plan (City of Hamilton - 2024)]], §1.1 to §1.3 and §2.3.
