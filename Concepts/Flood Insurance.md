---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a03044289562daf77c485ab34736cff74c7c4c4595b6bcce6fa056420025d1a1
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Flood Insurance.md
---

![[Media/Figures/Flood_Insurance.svg|340]]

**Flood Insurance** covers damage from overland water (river, coastal and surface flooding), as distinct from sewer backup or water escaping from plumbing. Until roughly 2015 residential overland flood was uninsurable in Canada. It was excluded from every homeowner policy, and losses were met by ad hoc government payments under [[Disaster Financial Assistance Arrangements|DFAA]].

## Water damage and its three covers

[[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC (2026)]] describes how a Canadian home policy splits water damage:

| Cover | Pays for |
| :--- | :--- |
| The base home policy | Sudden and accidental water damage inside the home, such as a burst pipe |
| Sewer backup, an optional add-on | Water or sewage backing up through sewers, drains or plumbing |
| Overland flood, an optional add-on | Excessive rainfall or snowmelt, and lakes, rivers and other fresh water overflowing and entering the home |

The two add-ons are [[Sewer Backup Coverage|sewer backup coverage]] and [[Overland Flood Coverage|overland flood coverage]]. Some insurers exclude coastal flooding from overland flood, and the term may refer to one product or several. For its 2024 Flood Survey, IBC counted as flood the damage from riverine and surface flooding and, where the policy covers it, seepage and groundwater, and left out sewer backup even where it is bundled with overland flood. Whether seepage and groundwater are covered is therefore read from each policy's wording.

> [!example]- A river overflows into a home's basement while its washing machine hose also bursts. Which cover pays for each? {Example}
> - River water overflowing and entering the home is overland flood, so it is paid only if the owner bought the overland flood add-on.
> - The burst hose is sudden and accidental water damage inside the home, so the base home policy pays for it.

Before 2013, overland flood insurance was largely unavailable to Canadian homeowners. By IBC's survey, about 94% of residential properties were eligible for it in 2024, and [[Insurance Take-Up|take-up]] rose from about 26% in 2017 to more than 70% in 2023.

## Why flood was uninsurable

Flood violated the conditions for private insurability in three ways:

1. Losses are spatially correlated: one event hits every property in the [[Floodplain|floodplain]] at once.
2. Severe [[Adverse Selection|adverse selection]] means only floodplain residents would buy.
3. The risk could not be mapped at the property level without modern elevation and hydrological data.

High-resolution flood mapping and catastrophe modelling made property-level pricing possible, the 2013 Alberta and Toronto floods made the coverage gap politically visible, and reinsurers made capacity available. Insurers now offer overland flood as an endorsement, usually with a sub-limit, a separate deductible and eligibility screening.

## Pricing flood risk

Flood loss distributions are extremely heavy-tailed and correlated, so pricing depends on catastrophe models rather than experience. The [[Probable Maximum Loss|PML]] drives reinsurance and capital, and [[OSFI]] treats flood accumulation as a [[Concentration Risk|concentration]] and [[Climate Risk|climate]] issue.

Climate change is shifting the hazard itself, so the historical record understates the future. This non-stationarity makes conventional return-period language unreliable.

> [!example]- What happens if this community's flood coverage is offered at one average premium? {Example}
> A community of $10{,}000$ homes has three zones:
>
> | Zone | Homes | Annual flood probability | Average loss |
> | :--- | ---: | ---: | ---: |
> | 1 | 500 | 10% | $\$80{,}000$ |
> | 2 | 1,500 | 1% | $\$60{,}000$ |
> | 3 | 8,000 | 0.05% | $\$40{,}000$ |
>
> > [!answer]-
> > - The risk-based pure premiums are $0.10 \times 80{,}000 = \$8{,}000$, $0.01 \times 60{,}000 = \$600$ and $0.0005 \times 40{,}000 = \$20$.
> > - Weighted by homes, the total is $4{,}000{,}000 + 900{,}000 + 160{,}000 = \$5{,}060{,}000$, an average of $\$506$.
> > - At $\$506$, zone 3 homeowners pay 25 times their expected loss and do not buy, and zone 2 homeowners are near break-even and mostly do not buy.
> > - Zone 1 homeowners pay one sixteenth of their expected loss and all buy, so the pool needs $\$8{,}000$ a policy against $\$506$ collected. This is [[Adverse Selection|adverse selection]] in a single step.
> > - Priced to the zone, zones 2 and 3 are insurable privately. At $\$8{,}000$ nobody in zone 1 buys, and below it no insurer writes.

## The residual gap

The highest-risk properties, those in frequent-flood zones, remain effectively uninsurable at any premium a homeowner would pay. This is the coverage gap Canadian flood policy is trying to close.

Proposals for a national flood insurance program centre on a public high-risk pool with a federal backstop, private delivery, and risk-based pricing with the subsidy made explicit rather than hidden. Such a pool needs an explicit, funded subsidy and a mitigation or relocation requirement, paired with land-use rules that stop the high-risk zone from growing.

[[Moral Hazard|Moral hazard]] at the land-use level is the defining policy problem. Government disaster assistance after every flood, and any subsidised premium, both reduce the incentive to avoid building in floodplains or to invest in mitigation. A well-designed program prices the risk and subsidises the household, not the location.

## Options for a national program

Canada's Task Force on Flood Insurance and Relocation costed four models in its 2022 report, [[GOC Flood Risks|Adapting to Rising Flood Risk]]. Each would last about 25 years, to give the market time to move to full risk-based pricing and owners time to reduce their risk. For the costing, a home is high risk when its flood premium would be more than 0.1% of its coverage:

> $$\frac{\text{Flood Premium}}{\text{Coverage Amount}} > 0.1\%$$

The threshold is $\$300$ for a $\$300{,}000$ policy, and about 10% of households are above it. In the two pool models, the private market is assumed to cover the other 90%.

| Model | Who it covers | Premium cap | Purchase | Levy on every home policy |
| :--- | :--- | :--- | :--- | ---: |
| Flat Cap High-Risk Pool | High-risk homes | $500 | Optional | $20 |
| Tiered High-Risk Pool | High-risk homes | $250 to $4,000, by quintile of reconstruction cost | Required with a mortgage | $40 |
| Public Insurer | All homes, through a Crown corporation | $3,000, with an income-based subsidy | Required, bundled with home insurance | $45 |
| Public Reinsurer (Layered) | All homes | None on the first $25,000 of cover; $3,000 above it | Optional on the first layer, required above | $20 |

Every model's cover reaches $\$300{,}000$ per event, with a $\$5{,}000$ deductible, and its public part has an automatic government backstop. Governments fund the premium caps and the subsidies, and the levy on every home policy lowers what governments must fund. The two pools need the least funding but leave significant residual risk with the uninsured. The Public Insurer costs governments the most but covers the most homes. The report notes that the $\$2.9$ billion of annual flood risk "does not go away with different arrangements, costs are simply shared differently".

> [!example]- What would a $\$2{,}400$ premium on $\$300{,}000$ of cover cost the homeowner under each model? {Example}
> - The premium is $2{,}400 / 300{,}000 = 0.8\%$ of the coverage, above 0.1%, so the home is high risk.
> - Flat Cap pool: the cap of $\$500$ applies, and governments and the levy fund the other $\$1{,}900$.
> - Tiered pool: the homeowner pays the lesser of $\$2{,}400$ and the cap for the home's quintile of reconstruction cost, which is $\$250$ to $\$4{,}000$.
> - Public Insurer: the $\$2{,}400$ is under the $\$3{,}000$ cap, so it is charged in full, less any income-based subsidy.
> - Public Reinsurer: the first $\$25{,}000$ of cover is at its full risk-based price, and the cover above it is capped at $\$3{,}000$ with the same subsidy.

In its July 2026 report, [[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC]] says the industry's position is that most households now have flood insurance through the private market, so a public program should be narrowly focused on the highest-risk properties. It should complement private coverage rather than replace it, and keep the incentives to reduce risk.

> [!trap] Pricing from the flood record
> The historical record understates future flood losses because climate change is shifting the hazard. Price from catastrophe models of the current hazard, not from experience or historical return periods.
