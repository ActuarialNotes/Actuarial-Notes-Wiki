---
Title: "Storm Water Management Model (SWMM)"
Authors: "U.S. Environmental Protection Agency"
Publisher: "U.S. Environmental Protection Agency"
Year: "2023"
date: "2023"
Type: "Dataset"
Available from: "[epa.gov](https://www.epa.gov/water-research/storm-water-management-model-swmm)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:aff09dba09e2feaab1ed6def20c3ff05184e4088ffd0e214b7252bceb4ee9cef
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/EPA Storm Water Management Model (SWMM) (US EPA - 2023).md
---
![[EPA Storm Water Management Model (SWMM) (US EPA - 2023) - Cover.svg]]

The U.S. Environmental Protection Agency's Storm Water Management Model (SWMM) estimates runoff quantity and quality in drainage systems. The EPA says it is used "throughout the world for decision support, emergency response, planning, analysis, and design related to stormwater, combined, and sanitary sewer systems as well as for other drainage systems". It is open source and freely available. The current release, SWMM 5.2.4, is dated 08/07/2023. SWMM 5 was first developed jointly with CDM Smith Inc., and the EPA maintains it.

## Software and Documentation
- Software: installers for SWMM 5.2.4 (32-bit and 64-bit), dated 08/07/2023. The source code of the computational engine and the user interface, and an API guide, are on the page and in the EPA's GitHub repository.
- Manuals: the SWMM 5.2 User's Manual (02/01/2022), Reference Manuals for hydrology, hydraulics and water quality, and an Applications Manual.
- Previous versions go back to SWMM 5.1.014 (02/18/2020), along with a utility for converting SWMM 4 files.

## Capabilities
- It runs single-event or long-term simulations of runoff quantity and quality.
- Hydraulic modelling routes runoff through networks of pipes, channels, storage and treatment units, pumps, weirs and orifices. It uses kinematic wave or full dynamic wave routing, and handles backwater, surcharging, reverse flow and surface ponding.
- Hydrologic processes include rainfall and evaporation varying over time and space, snowmelt, depression storage, infiltration, percolation to groundwater, and nonlinear reservoir routing of overland flow. A study area is divided into sub-catchments, each with its own pervious and impervious fractions.
- Pollutant load estimation: buildup and wash-off by land use, and routing and treatment of water quality constituents.
- The SWMM Climate Adjustment Tool (SWMM-CAT) applies monthly adjustment factors from global climate models. It has not been maintained since March 18, 2025, and the EPA points users to the upcoming NOAA Atlas 15.

## Applications
- Designing and sizing drainage components and detention facilities for flood control.
- Mapping [[Floodplain|floodplains]] of natural channels. The page says "SWMM 5 is a FEMA-approved model for National Flood Insurance Program studies."
- Designing control strategies to minimize [[Combined Sewer|combined sewer]] overflows, and evaluating inflow and infiltration on sanitary sewer overflows.
- Evaluating best management practices and low impact development.

## Green Infrastructure as LID Controls
- SWMM models eight generic green infrastructure practices as low impact development (LID) controls: bioretention cells, continuous permeable pavement, green roofs, infiltration trenches, rain barrels or cisterns, rain gardens, rooftop (downspout) disconnection, and vegetative swales.

## Related readings
- [[Grindstone Creek Natural Assets Management Project (MNAI - 2022)]]: built a new hydrologic model of Grindstone Creek in PCSWMM (p. 40).
- [[HEC-HMS Hydrologic Modeling System (USACE - 2026)]]: the Corps of Engineers' watershed model.

## Sources
- [Storm Water Management Model (SWMM)](https://www.epa.gov/water-research/storm-water-management-model-swmm) — the EPA's page, last updated October 7, 2026, read 2026-12-14 (sha256 f5ea6331d35940709a9da5ede476aef2d6f6c700e7da790f44e7f3be2d0026a4). Every section above comes from it.
