---
Title: "Hamilton Conservation Open Data"
Authors: "Hamilton Conservation Authority"
Publisher: "Hamilton Conservation Authority"
Year: "2026"
date: "2026"
Type: "Dataset"
Available from: "[hca-open-data-camaps.hub.arcgis.com](https://hca-open-data-camaps.hub.arcgis.com/)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:967648b5d17463885ab75d1020cbfffbd848a2325a3f9978c7fdfc1d3d44da07
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Hamilton Conservation Open Data (Hamilton Conservation Authority).md
---
![[Hamilton Conservation Open Data (Hamilton Conservation Authority) - Cover.svg]]

The Hamilton Conservation Authority's open data hub, an ArcGIS Hub site that lists 32 map layers of its watershed for download as CSV, shapefile, GeoJSON or KML, or through a GeoServices API. Sixteen are HCA's own layers (watercourses, water bodies, watersheds and subwatersheds, contours, forest cover, monitoring stations), one is HCA Regulated Areas, and fourteen are source water protection layers of the Halton-Hamilton Source Protection Region; the last is HCA's logo. HCA's layers are released under the HCA Open Data Licence v1.0, and each links a metadata information sheet.

## The layers
- Hydrology: HCA_Watercourses, HCA_Water Bodies, HCA_Watersheds, HCA_Subwatersheds and HCA_Subwatersheds_SWP, HCA_Watershed Jurisdictional Boundary, and HCA_Monitoring Stations_Water Resources (keywords: rain gauge, snow survey, stream gauge, flow).
- Topography: HCA_Contours_1m, HCA_Contours_0_5m, HCA_Contours_2007_Stoney/Battlefield Creeks EA, HCA_Niagara Escarpment and HCA_Christie Lake Bathymetry.
- Land and recreation: HCA_Forest_Cover, HCA_Managed Forest Plan, HCA_Trails and HCA_Public Parking.
- HCA Regulated Areas (below).
- Source water protection (SWP), under a custom licence: wellhead protection areas and their vulnerability, intake protection zones and their vulnerability scores, significant groundwater recharge areas, highly vulnerable aquifers, impervious surface area, percent managed lands, livestock density and the Halton-Hamilton Source Protection Region boundary.
- The catalogue lists HCA's layers as modified 2026-10-23 and the SWP layers 2025-09-10.

## HCA Regulated Areas
- In its metadata sheet (last updated May 1, 2026), the layer "represents the approximate area and boundary of land or water that is regulated by HCA under Ontario Regulation 41/24", for use as "a preliminary check for potential regulation, and not definitive information"; HCA Planning staff confirm whether land is regulated.
- It gives only the total regulated area, generalized, and not its components. It merges rivers and streams flooding and erosion hazard (confined and unconfined systems), inland lakes and ponds, shorelines flooding and erosion, wetlands, and hazardous lands (unstable bedrock).
- Polygons covering the HCA watershed only, in NAD83, UTM Zone 17N, maintained annually.
- The rules for the land it maps are on HCA's [[HCA Regulation and Permits (Hamilton Conservation Authority)|regulation and permits]] page, and its flood hazard part is the regulated [[Floodplain|floodplain]].

## HCA Open Data Licence v1.0
- A worldwide, royalty-free, perpetual, non-exclusive licence to copy, publish, distribute, adapt and use the information commercially.
- A user must include the attribution "Contains Information made available under HCA Open Data Licence v1.0", must not suggest official status or endorsement, and must not misrepresent the information or its source.
- It does not cover personal information, third-party rights HCA cannot license, or other intellectual property such as trademarks. The information is licensed "as is", with no warranty.

## Sources
- [Hamilton Conservation Open Data](https://hca-open-data-camaps.hub.arcgis.com/) — the hub, read 2026-12-14 through its DCAT catalogue at `/data.json` (sha256 6a9e706b9b5a7cf6e3137792648143520b42b7cbcf6bb509082ac081802d386a): every layer's title, dates, keywords, formats and licence. The layers' data were not downloaded
- [HCA Regulated Areas: Metadata Information Sheet (CA Core Metadata)](https://metadata.cacore.ca/Public/Details/id=1082) — read 2026-12-14 (HTML sha256 588efe33013eb38b23343904b3f881b3ebbdc090f31315d048eea0b02b2c315c): abstract, extent, datum, maintenance and methodology
- [HCA Open Data Licence v1.0](https://conservationhamilton.ca/wp-content/uploads/2026/10/HCA-Open-Data-Licence_FINAL_V1.pdf) — the licence, 2 pages, read 2026-12-14 (sha256 872112b323db306edf6605032b3724f842fb71b4aa6f54956893a5434562de0c)
