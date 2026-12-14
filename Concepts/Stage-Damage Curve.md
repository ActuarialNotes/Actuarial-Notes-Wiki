---
aliases:
  - Depth-Damage Curve
  - Stage-Damage Function
  - Depth-Damage Function
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3bafec8a63d6d7020a988a7affefc2f0222b78759444abf67c7d4120e3803bbe
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stage-Damage Curve.md
---

A **Stage-Damage Curve**, also called a depth-damage curve, is the relationship between the depth of water above or below the first floor of a building and the flood damage that depth causes. A curve gives the average damage of a class of similar buildings, such as one-storey houses with a basement, so it is applied to every building of that class.

A curve is read at the depth of water on the main floor. For a building whose grade elevation and main-floor height are known, that depth, the damage curve height, is

> $$\text{Damage Curve Height} = \text{Flood Elevation} - (\text{Main Floor Height Above Grade} + \text{Grade Elevation})$$

- $\text{Flood Elevation}$ is the water surface elevation at the building in the flood being modelled.
- $\text{Grade Elevation}$ is the ground elevation at the building.
- $\text{Main Floor Height Above Grade}$ is the height of the first floor above the ground.
- A negative height means the water is below the main floor and can still reach the basement.

The building's damage is then

> $$\text{Total Damage} = \text{Basement Damage} + \text{Main Floor Damage}$$

- $\text{Main Floor Damage}$ is the dollar value on the curve at the damage curve height.
- $\text{Basement Damage}$ is read from the class's basement curve.

Structure and contents have separate curves, and so do residential and non-residential buildings. A building near the flood line but outside it can still have basement damage from sewer backup or seepage.

> [!example]- What is the damage to this house? {Example}
> A house has its grade at 100.00 m and its main floor 0.60 m above grade. A flood brings the water surface to 101.20 m. The curves for its class give:
>
> | Curve | Depth | Damage ($) |
> | :--- | ---: | ---: |
> | Basement | Flooded | 35,000 |
> | Main floor | 0.60 m | 18,000 |
>
> > [!answer]-
> > - The damage curve height is $101.20 - (0.60 + 100.00) = 0.60$ m.
> > - The main floor damage is the curve's value at 0.60 m, $\$18{,}000$.
> > - The water is above the main floor, so the basement is flooded, at $\$35{,}000$.
> > - The total damage is $35{,}000 + 18{,}000 = \$53{,}000$.

> [!idea] The idea
> A curve prices one depth for an average building, so it is reliable for a group of buildings and uncertain for any one of them.

In the [[Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure (NRCan - 2021)|federal flood damage guidelines]], Ontario curves built from 76 one-storey houses with basements varied by about $\$10{,}000$ at 0 m and about $\$25{,}000$ at 2.4 m.

## Types of stage-damage curves

- **Empirical** curves come from damage data recorded after past floods.
- **Synthetic** curves are built from expert knowledge of the damage to each component of a building.
- **Absolute** curves give damage in dollars, usually per square metre of floor area. Most Canadian curves are absolute.
- **Relative** curves give damage as a percentage of the building's [[Replacement Cost|replacement value]]. This form is most common in the United States.

A curve gives one dollar value for one depth, so it leaves out flow velocity, debris, contamination and how long the water stays. A flood that destroys a building calls for an adjustment on top of the curve.

## Expected annual damage

Running the curves over every building for floods of several return periods gives the total damage $D$ of each flood. Plotted against the annual probability $p$ that the flood is exceeded, these points form a damage-frequency curve, and the [[Expected Annual Damage|expected annual damage]] is the area under it:

> $$\text{EAD} = \int_0^1 D(p)\, dp$$

- $D(p)$ is the total damage, direct and indirect, of the flood whose annual exceedance probability is $p$.
- A flood with a return period of $T$ years has $p = 1/T$.

From damages at a few return periods, the area is approximated by trapezoids between neighbouring probabilities. EAD is the [[Expected Loss|expected loss]] per year from flooding. A mitigation measure is compared with its annualized cost through the reduction in EAD it produces.

> [!example]- What is this neighbourhood's expected annual damage up to the 1-in-100 flood? {Example}
> No flood more frequent than 1-in-10 does damage. The total damages are:
>
> | Flood | Exceedance probability | Damage ($M) |
> | :--- | ---: | ---: |
> | 1-in-10 | 0.10 | 2 |
> | 1-in-25 | 0.04 | 6 |
> | 1-in-50 | 0.02 | 10 |
> | 1-in-100 | 0.01 | 15 |
>
> > [!answer]-
> > - Between 0.10 and 0.04 the area is $0.06 \times (2 + 6)/2 = 0.24$, in $\$$M.
> > - Between 0.04 and 0.02 it is $0.02 \times (6 + 10)/2 = 0.16$.
> > - Between 0.02 and 0.01 it is $0.01 \times (10 + 15)/2 = 0.125$.
> > - The expected annual damage is $0.24 + 0.16 + 0.125 = 0.525$, or $\$525{,}000$ a year, before floods rarer than 1-in-100 are added.

> [!trap] Curves from another region
> A curve carries the building costs and building stock of the place it was built for. Before use elsewhere, index it to current costs and adjust it to the local region, or the damage is mispriced for every building at once.
