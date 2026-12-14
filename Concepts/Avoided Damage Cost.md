---
aliases:
  - Avoided Damage
  - Damages Avoided
  - Avoided Cost
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:4a6a22eddcb3e10563df717a5c94ab7344065c4ed34db8b164add0b2df196a30
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Avoided Damage Cost.md
---

An **Avoided Damage Cost** is the value of a flood protection, such as a dike, a retrofit or a [[Natural Asset|natural asset]], measured as the damage it prevents: the damage that would happen without it less the damage that happens with it. For one flood it is

> $$\text{Avoided Damage} = \text{Damage}_{\text{without}} - \text{Damage}_{\text{with}}$$

- $\text{Damage}_{\text{without}}$ is the modelled damage if the protection were removed or replaced.
- $\text{Damage}_{\text{with}}$ is the modelled damage with the protection in place.

Avoided cost is one of the direct market methods for valuing an [[Ecosystem Service|ecosystem service]], beside [[Replacement Cost|replacement cost]]. Replacement cost asks what it would cost to build infrastructure that provides the same service. Avoided damage asks what the service saves.

> [!example]- What damage did Uptown Waterloo's wetlands avoid in a Hurricane Hazel level flood? {Example}
> The modelled flood damaged buildings in Uptown Waterloo by $\$84{,}486{,}719$ with its wetlands kept, and by $\$135{,}581{,}997$ had they been replaced by agricultural land.
>
> > [!answer]-
> > - The avoided damage is $135{,}581{,}997 - 84{,}486{,}719 = \$51{,}095{,}278$.
> > - As a share of the damage without the wetlands, it is $51{,}095{,}278 / 135{,}581{,}997 = 38\%$.

The figures are from [[When the Big Storms Hit (Intact Centre on Climate Adaptation - 2017)|When the Big Storms Hit]], which treats the damages avoided by keeping wetlands as their economic benefit for flood attenuation. At its rural pilot site the avoided damage was $\$3.57$ million, or 29%.

## Avoided damage per year

A flood of one size gives the damage avoided in that flood. To compare a protection with its yearly cost, the damage is modelled for floods of several [[Return Period|return periods]] with and without it, and the avoided damage per year is the reduction in [[Expected Annual Damage|expected annual damage]]:

> $$\text{Annual Avoided Damage} = \text{EAD}_{\text{without}} - \text{EAD}_{\text{with}}$$

At both pilot sites of When the Big Storms Hit, only the Hurricane Hazel level flood, approximately a 1-in-500 year event, damaged buildings. The floods from 1-in-2 to 1-in-100 years did none, so the report priced one event and gave no annual figure.

## Depending on the damage estimate

An avoided damage is a difference between two estimates, so it moves with the method used to price the damage. When the Big Storms Hit priced its rural site three ways:

| Method | Damage with wetlands ($) | Damage without ($) |
| :--- | ---: | ---: |
| Average insurable claims, 2013 GTA flood | 994,847 | 1,841,353 |
| Ontario's Flood Damage Estimation Guide (2007) | 4,317,619 | 5,171,833 |
| Alberta's depth-damage functions (2014) | 8,861,614 | 12,432,234 |

> [!example]- How much damage did the rural site's wetlands avoid under each method in the table? {Example}
> - Average insurable claims: $1{,}841{,}353 - 994{,}847 = \$846{,}506$, or 46%.
> - Ontario's guide: $5{,}171{,}833 - 4{,}317{,}619 = \$854{,}214$, or 17%.
> - Alberta's functions: $12{,}432{,}234 - 8{,}861{,}614 = \$3{,}570{,}620$, or 29%.
> - The dollar figure ranges over a factor of about four, so the method is reported with the result. The report recommends Alberta's functions as the most recent and applicable data.

> [!trap] Choosing what replaces the protection
> The damage without a protection depends on what is assumed in its place. When the Big Storms Hit replaced its wetlands with agricultural land. Had they been replaced by impervious urban surfaces, the damage avoided would have been larger, so the report calls its figures conservative.
