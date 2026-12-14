---
Title: "HEC-HMS: Hydrologic Modeling System"
Authors: "Hydrologic Engineering Center"
Publisher: "U.S. Army Corps of Engineers"
Year: "2026"
date: "2026"
Type: "Dataset"
Available from: "[hec.usace.army.mil](https://www.hec.usace.army.mil/software/hec-hms/)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0644bc46add25e01fcff33e6eeba407542922a91c537820cc89d979ded716846
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/HEC-HMS Hydrologic Modeling System (USACE - 2026).md
---
![[HEC-HMS Hydrologic Modeling System (USACE - 2026) - Cover.svg]]

The U.S. Army Corps of Engineers' Hydrologic Engineering Center publishes HEC-HMS, software for [[Hydrological Model|hydrological modelling]]. In the Center's words, it is "designed to simulate the complete hydrologic processes of dendritic watershed systems". Version 4.14 is the current release for Windows, and 4.15 is in beta. Anyone outside the Corps may use it without charge, but HEC gives them no user support.

## About the software
- It includes event infiltration, unit hydrographs and hydrologic routing. For continuous simulation it adds evapotranspiration, snowmelt and soil moisture accounting.
- Supplemental tools cover model optimization, streamflow forecasting, depth-area reduction, model uncertainty, erosion and sediment transport, and water quality.
- Results are stored in HEC-DSS (Data Storage System). The Center lists studies of water availability, urban drainage, flow forecasting, future urbanization impact, reservoir spillway design, flood damage reduction, [[Floodplain|floodplain]] regulation and systems operation as uses.
- Distribution: "Use is not restricted and individuals outside of the Corps of Engineers may use the program without charge. HEC will not provide user assistance or support for this software to non-Corps users."
- The downloads page lists HEC-HMS 4.14 for Windows (205 MB) and a portable version (242 MB), archived versions back to 4.5, and 4.15 Beta 2. The 4.14 release notes say it moves to Java 21. They give no release date.

## Watershed Physical Description
- A basin model connects subbasins, reaches, junctions, reservoirs, diversions, sources and sinks in a dendritic network. Computation proceeds downstream.
- Infiltration losses: five methods for single events (Initial and Constant, [[SCS Curve Number]], Exponential, Green and Ampt, Smith Parlange). Three more for long periods (Deficit and Constant, Layered Green and Ampt, Soil Moisture Accounting). Four of these also come in gridded versions.
- Seven transform methods turn excess precipitation into runoff, including the Clark, Snyder and SCS unit hydrographs, ModClark and kinematic wave.
- There are five baseflow methods and eight reach routing methods, among them Lag, Muskingum, Modified Puls, Kinematic Wave and Muskingum-Cunge.
- Reservoirs, pumps and diversions can be represented.

## Meteorology Description
- Historical precipitation: a user-specified hyetograph, gage weights, inverse distance and gridded precipitation such as radar data.
- Synthetic precipitation includes the frequency storm, which produces a storm with a specific exceedance probability from NWS Technical Paper 40 and NOAA Atlas 2 and Atlas 14. Other methods are the standard project storm, the NRCS hypothetical storm (TR-55) and HMR52 for probable maximum precipitation.
- Six potential evapotranspiration methods, and temperature-index snowmelt.

## Hydrologic Simulation
- A run combines a basin model, a meteorologic model and control specifications (start, end and time interval). Summary tables report peak flow and total volume.

## Model Optimization and Uncertainty
- Model Optimization: parameters are estimated against observed discharge using seven objective functions and two search methods.
- Forecasting Streamflow: subbasins can be grouped into zones.
- Depth-Area Reduction: the storm area is adjusted for each point where flow is needed, for example for a 1% storm.
- Assessing Model Uncertainty: parameters are given probability distributions, and a Monte Carlo simulation describes the uncertainty in peak flow, volume and reservoir pool elevation.

## Sediment and Water Quality
- Surface erosion is modelled by MUSLE for rural areas and by build-up/wash-off for urban areas. Channel erosion and deposition are also modelled, along with nitrogen and phosphorus.

## GIS Connection
- Since version 4.4, watershed delineation from a digital elevation model has been built in. Before that it needed HEC-GeoHMS, an ArcGIS plugin.

## Related readings
- [[Grindstone Creek Natural Assets Management Project (MNAI - 2022)]]: built a new hydrologic model of Grindstone Creek in PCSWMM, not HEC-HMS.
- [[EPA Storm Water Management Model (SWMM) (US EPA - 2023)]]: the EPA's model for urban drainage systems.

## Sources
- [HEC-HMS](https://www.hec.usace.army.mil/software/hec-hms/) — the home page, read 2026-12-14 (sha256 9b73b5915bb3c58dda667f0ce3e3d69e5302cb672f471fe5e72c70bed7daf138). Gives the description, the procedures and HEC-DSS.
- [HEC-HMS Features](https://www.hec.usace.army.mil/software/hec-hms/features.aspx) — read 2026-12-14 (sha256 6d0d1f7b22d9051596333ff34456e7e6748b1e1da46c7ede2eff6af9437642fa). Covers every section from Watershed Physical Description to GIS Connection.
- [HEC-HMS Downloads](https://www.hec.usace.army.mil/software/hec-hms/downloads.aspx) — read 2026-12-14 (sha256 2b8bd832db9594033f2efdfa312bb22ab73f6857bfaefa9c5eec369884ac6356). Gives the versions and the distribution statement.
- [v.4.14.0 Release Notes](https://www.hec.usace.army.mil/confluence/hmsdocs/hmsum/4.14/release-notes/v-4-14-0-release-notes) — read 2026-12-14 (sha256 e5dd13d0230326d0010d92e026f34982848dff4b504d024b3f45d47aae1600f5). Says version 4.14 moves to Java 21.
