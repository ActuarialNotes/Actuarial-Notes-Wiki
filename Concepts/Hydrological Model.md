---
aliases:
  - Hydrologic Model
  - Hydraulic Model
  - Hydrologic and Hydraulic Modelling
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fdf3c74127f60259ffe3538883a7884ef596b5b215c4cbd0347a1228c8c27761
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Hydrological Model.md
---

A **Hydrological Model** is a computer model of a watershed that takes a rainfall event and gives the flows it produces in the watershed's streams. A **hydraulic model** takes those flows and gives the depths and extents of the flooding they cause.

A flood damage study runs the two in a chain:

1. A rainfall event, usually a design storm of a given [[Return Period|return period]], such as a 100-year, 12-hour storm, or a historical storm such as Hurricane Hazel.
2. The hydrological model (GAWSER or PC-SWMM, for example) turns the rainfall into stream flows, after the watershed's storage and infiltration have taken their share.
3. The hydraulic model (HEC-RAS, in one or two dimensions) turns the flows into flood elevations, depths and extents. In the Credit River study, culverts, bridges and dams were represented in the hydraulic model only.
4. [[Stage-Damage Curve|Depth-damage curves]] turn the depth at each flooded building into a damage.

> [!idea] The idea
> Each model answers one question and passes its answer to the next, so a study needs the whole chain to put a dollar value on a change in the watershed.

> [!example]- Which model would show that removing a wetland floods three more houses? {Example}
> - Removing the wetland removes storage, which the hydrological model represents, so that model gives the higher flows.
> - Whether the higher flows reach the three houses is a question of flood elevations and extents, which the hydraulic model answers.
> - The study needs both: the hydrological model's flows are the hydraulic model's input.

## Storage in the model

A hydrological model represents land cover by its storage. In the Credit River model of [[When the Big Storms Hit (Intact Centre on Climate Adaptation - 2017)|When the Big Storms Hit]], a wetland is a hydrologic response unit whose main parameter is its maximum depression storage depth. In the Laurel Creek model, many small wetlands in a catchment are spread over the whole catchment as one depth of storage:

> $$\text{Depth of Storage} = \frac{V}{A}$$

- $V$ is the volume of wetland storage in the catchment, estimated from a digital elevation model.
- $A$ is the catchment's area.

The depth is added to the catchment's depression storage. To simulate removing the wetlands, the modellers lowered the depression storage to the values for agricultural land.

> [!example]- What depth of storage do these wetlands give their catchment? {Example}
> A catchment of $2\ \text{km}^2$ holds small wetlands with $40{,}000\ \text{m}^3$ of storage between them.
>
> > [!answer]-
> > - The catchment's area is $2\ \text{km}^2 = 2{,}000{,}000\ \text{m}^2$.
> > - The depth of storage is $40{,}000 / 2{,}000{,}000 = 0.02\ \text{m}$, or $20\ \text{mm}$ over the whole catchment.
> > - Removing the wetlands lowers the catchment's depression storage by up to that depth.

## Event and continuous simulation

An **event** simulation runs one storm. Its wetlands start with zero water depth, so their whole storage is available to reduce flooding downstream. A **continuous** simulation runs the year: the storage fills quickly, then rises and falls with precipitation, evaporation and infiltration. Peak flow and infiltration can be assessed by event-based modelling. Water quality needs continuous simulation.

> [!example]- Why did the Grindstone Creek project not value its natural assets' water quality benefits? {Example}
> - The project used event-based modelling, which was enough for peak flow and infiltration.
> - Water quality needs continuous simulation, which the project did not run.
> - The report suggests calibrating the existing model with pollutant data to compare those benefits later.

## Scenarios

A study runs the same storm through the model under different scenarios and compares the results. The [[Grindstone Creek Natural Assets Management Project (MNAI - 2022)|Grindstone Creek project]] modelled a 100-year, 12-hour rainfall event three ways:

1. Baseline: the natural assets where they are now.
2. The natural assets replaced by a "bare earth" land use.
3. Stormwater ponds and low impact development added in their place, sized to give the baseline's peak flow and infiltration.

The change in peak flow from scenario 1 to scenario 2 measures the assets' [[Flood Attenuation|flood attenuation]]. The cost of the infrastructure in scenario 3 is their [[Replacement Cost#Replacement cost of a natural asset|replacement cost]]. Further scenarios apply a 2050 climate change rainfall event to scenarios 1 and 3.

> [!example]- Which two scenarios value a wetland by what it would cost to replace? {Example}
> - Scenario 3 sizes ponds and low impact development to match what the natural assets do in scenario 1.
> - The cost of building them is what the assets save the municipality, so scenarios 1 and 3 are compared.
> - Scenario 2 shows how much the assets do, not what replacing them would cost.

## Calibration

A model is calibrated and verified against observed data: stream flow gauges, precipitation gauges and records of past flood events. The models used for *When the Big Storms Hit* had been calibrated against observed gauge and reservoir flow data for floodplain mapping. Conservation Halton's network of telemetered rain gauges grew from 6 to 41.

> [!trap] Reading a model's output as a prediction
> A model's flows and depths follow from its assumptions. The Grindstone Creek report says all modelling uses assumptions, has limitations and is not predictive. *When the Big Storms Hit* notes that GAWSER is not an integrated ground and surface water model, so it may significantly underestimate the effect of wetlands on flood attenuation.

