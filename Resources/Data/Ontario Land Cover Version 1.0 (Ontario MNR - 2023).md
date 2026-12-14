---
Title: "Ontario Land Cover Version 1.0"
Authors: "Science and Research Branch"
Publisher: "Ontario Ministry of Natural Resources"
Year: "2023"
date: "2023"
Type: "Dataset"
Available from: "[data.ontario.ca](https://data.ontario.ca/dataset/ontario-land-cover-version-1-0)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f02e966a657b6599e29676c9c3aa683734cf6097bc1975d7ffd0c20a024251b4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Ontario Land Cover Version 1.0 (Ontario MNR - 2023).md
---
![[Ontario Land Cover Version 1.0 (Ontario MNR - 2023) - Cover.svg]]

Ontario Land Cover (OLC) is the Ontario Ministry of Natural Resources' inventory of the province's land cover, which it describes as "a comprehensive, standardized, landscape level inventory of Ontario's natural, rural and anthropogenic (human made) features." Version 1.0 has two baseline raster layers, for the 2015 and 2020 reporting periods, and one polygon layer of the landscape changes from 2015 to 2020. It is released under the Open Government Licence – Ontario.

## What it contains
- Two baseline raster layers, one for 2015 and one for 2020, each classing the land into the 28 values below, grouped here into the broad categories the change layer counts losses and gains in.
- One polygon layer of changes from 2015 to 2020. Its fields are the change period, the class before (`CHANGE_FROM`) and after (`CHANGE_TO`), and the broad category lost and gained.
- Status: completed. Maintenance: updated as needed.

## Baseline classes
- Rare community: 11 prairie, 12 savannah, 13 alvar, 14 dune.
- Other natural: 15 meadow, 16 shrubland, 17 barren, 18 sparse treed, 25 hedge row, 41 water.
- Forest: 21 coniferous, 22 mixedwood, 23 deciduous, 24 transitional forest. A forest has tree cover of 25% or more; coniferous and deciduous each mean 75% or more of the canopy over 2 m tall.
- Wetland: 31 coniferous, 32 mixedwood, 33 deciduous and 34 transitional treed swamp, 35 thicket swamp, 36 bog, 37 fen, 38 marsh. Each has a water table "seasonally or permanently at, near or above substrate surface".
- Anthropogenic: 51 built up area-pervious (parks, golf courses, playing fields, lawns, brownfields, transportation right-of-ways), 52 anthropogenic ("land use with impervious surface", including residential, industrial, commercial and civic areas, mines and aggregate extraction) and 55 transportation (highways, roads, runways).
- Cropland: 53 cropland (row crops, orchards, vineyards) and 54 hay/pasture.
- 99 unclassified, for areas with too little data to classify.

## Getting the data
- Two download packages: an Esri-compatible file geodatabase and an open-source compatible package.
- A web service of the baseline layers as an ArcGIS Image Server REST endpoint, a Web Mapping Service (WMS) and a Web Coverage Service (WCS), all in Web Mercator. The image service is one band of 8-bit values at a pixel size of 15 × 15.
- The catalogue lists ArcGIS and QGIS as the software to open it with.

## Sources
- [Ontario Land Cover Version 1.0](https://data.ontario.ca/dataset/ontario-land-cover-version-1-0) — Ontario's Data Catalogue record, read 2026-12-14 through its API (`package_show`, sha256 df734f745f15801d3665cf5e922629cd746ab8664ed4d955cf7a035568a3886c): description, author, licence, update frequency, record created 2024-08-06 and modified 2025-02-07
- [Ontario Land Cover Version 1.0 on Ontario GeoHub](https://geohub.lio.gov.on.ca/documents/667367a759214a089917adccdbae7cb2/about) — the item, read 2026-12-14 through the ArcGIS item API (sha256 4d06e550c9feb26c638ac197f81395f61bd6ce037a7018c8bb442acba6727da9): the layers, packages, service URLs, status and "© King's Printer for Ontario, 2023"
- [Baseline Class Descriptions](https://www.publicdocs.mnr.gov.on.ca/mirb/ONTARIO_LAND_COVER_BASELINE_CLASS_DESCRIPTIONS.txt) — read 2026-12-14 (sha256 0f490f129ffd916807584ec60327475604d839eca708682963f9c841a6baffea)
- [Changes Descriptions](https://www.publicdocs.mnr.gov.on.ca/mirb/ONTARIO_LAND_COVER_CHANGES_DESCRIPTIONS.txt) — read 2026-12-14 (sha256 7580df2d91669fa27b6181e51aec2a5ad3e1bb468438e83c8523de00db9f3abe): the change fields and category groupings
- [Ontario Land Cover Baseline image service](https://ws.geoservices.lrc.gov.on.ca/arcgis5/rest/services/Thematic/Ontario_Land_Cover_Baseline_V1/ImageServer) — its description, read 2026-12-14 (sha256 7e998316fa4e386a04e720f6836f9e8f13d657985789e8626eda55d4310ca6f5): pixel size, bands and pixel type. The data packages were not downloaded
