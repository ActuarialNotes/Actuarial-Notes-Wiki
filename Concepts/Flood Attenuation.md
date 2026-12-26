---
aliases:
  - Peak Flow Attenuation
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:04664e8b883afa22c508462048e9ed95d9d441fa1e2952b6b9960f296ce1e398
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Flood Attenuation.md
---
**Flood Attenuation** is the reduction of a flood's peak flow by land that stores, slows or soaks up water before it reaches a stream. [[When the Big Storms Hit (Intact Centre on Climate Adaptation - 2017)|When the Big Storms Hit]] describes how wetlands do it:

1. They reduce the rate at which water moves over land.
2. They let more water infiltrate into the ground.
3. They spread out the timing of the water's delivery to streams during a storm.
4. Floodplain wetlands, which adjoin rivers, slow flood waves and store large quantities of surface water.

The report says this reduces the frequency and size of flooding, most of all when the watershed's soils are not saturated. Urban growth works the other way, raising [[Runoff|runoff]] volume and peak flows.

## Measuring attenuation

Attenuation is measured by modelling the same storm twice, with the land as it is and with it replaced. The [[Grindstone Creek Natural Assets Management Project (MNAI - 2022)|Grindstone Creek project]] modelled a 100-year, 12-hour rainfall with the watershed's [[Natural Asset|natural assets]] in place and with them replaced by bare earth. The increase in peak flow from losing the land is

> $$\text{Increase in Peak Flow} = \frac{Q_{\text{replaced}} - Q_{\text{baseline}}}{Q_{\text{baseline}}}$$

- $Q_{\text{baseline}}$ is the modelled peak flow with the land as it is.
- $Q_{\text{replaced}}$ is the modelled peak flow with the land replaced.

At Grindstone Creek, replacing the natural assets with bare earth increased peak flow by between 9 and 434 per cent.

> [!example]- By how much does losing this catchment's wetland raise its peak flow? {Example}
> The catchment's modelled peak flow is 2.0 m³/s with its wetland and 5.0 m³/s with the wetland replaced by bare earth.
>
> > [!answer]-
> > - The increase is $5.0 - 2.0 = 3.0$ m³/s.
> > - As a share of the baseline, it is $3.0 / 2.0 = 150\%$.

## Valuing attenuation

The readings price attenuation in two ways.

- **[[Avoided Damage Cost|Avoided damage]]** prices the flood damage the land prevents. When the Big Storms Hit calls the damages avoided by keeping wetlands their economic benefit for flood attenuation.
- **[[Replacement Cost|Replacement cost]]** prices the engineered works that would give the same attenuation. Grindstone Creek sized stormwater ponds to reproduce the natural assets' peak flow, and a bio-retention cell to reproduce their infiltration, then costed them from recent tenders.

The Grindstone Creek replacement costs per square metre of natural asset are about $\$65$ for forest, $\$200$ for swamp, $\$203$ for marsh and $\$324$ for open water.

> [!example]- What is the stormwater value of a 2-hectare marsh at Grindstone Creek's rate? {Example}
> - A hectare is $10{,}000$ m², so the marsh is $20{,}000$ m².
> - At $\$203$ per m², its value is $20{,}000 \times 203 = \$4{,}060{,}000$.

> [!example]- What share of the rural site's damage did its wetlands avoid in a Hurricane Hazel level flood? {Example}
> When the Big Storms Hit's third damage method gives $\$8{,}861{,}614$ of building damage at its rural pilot site with the wetlands kept, and $\$12{,}432{,}234$ with them replaced by agricultural land.
>
> > [!answer]-
> > - The avoided damage is $12{,}432{,}234 - 8{,}861{,}614 = \$3{,}570{,}620$.
> > - As a share of the damage without the wetlands, it is $3{,}570{,}620 / 12{,}432{,}234 = 29\%$.

The value depends on the damage method. The same site's avoided damage was 46% by average insurance claims and 17% by Ontario's 2007 depth-damage curves.

## Attenuation in a changing climate

Grindstone Creek also modelled a 2050 [[Climate Change|climate change]] rainfall event. With the natural assets in place, it raised peak flow by $18.0$ m³/s, or 41.8% on average. Adding low impact development measures that capture 25 mm of rainfall to heavily urbanized catchments reduced peak flows by 6% at the watershed scale.

> [!trap] No damaged buildings means no avoided damage
> Attenuation can lower a storm's peak without changing what it costs. At both of When the Big Storms Hit's sites, only a Hurricane Hazel level storm damaged buildings, so the 2- to 100-year storms show no avoided damage. The value of attenuation is read at the storm that does damage, or across every storm as [[Avoided Damage Cost#Avoided damage per year|avoided damage per year]].
