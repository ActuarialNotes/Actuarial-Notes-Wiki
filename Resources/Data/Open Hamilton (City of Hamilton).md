---
Title: "Open Hamilton"
Authors: "City of Hamilton"
Publisher: "City of Hamilton"
Year: "2026"
date: "2026"
Type: "Dataset"
Available from: "[open.hamilton.ca](https://open.hamilton.ca/)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cd7b398f690c58dfd86232fd9ac15fbf52cd09d2d8a64cf29a35fcec1d4fd242
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Open Hamilton (City of Hamilton).md
---
![[Open Hamilton (City of Hamilton) - Cover.svg]]

The City of Hamilton's open data catalogue, an ArcGIS Hub site. On 2026-12-14 its search page counted 464 items: 336 datasets, 83 documents and 45 apps and maps. A dataset is a feature service that can be downloaded as CSV, GeoJSON, KML or a ZIP file, or read through a GeoServices API. Some summary tables offer the API alone. The documents are mostly PDF maps from the City's static map gallery. Most items are released under the City's Open Data Licence.

## Water and wastewater
- The drinking water system: Water Main, Water Valve, Water Node, Water Hydrant, Water Hydrant Branch and Water Pressure District. The catalogue lists them as modified 2025-05-22, and Water Main 2026-11-17.
- The wastewater system: Sewer Main ("sanitary, forcemains, stormwater and combined pipes"), Sewer Manhole, Sewer Valve, Sewer Node and Sewer Lift Station, modified 2025-05-22.
- Stormwater Management Facilities: the City-owned ("assumed") facilities, which "includes dry ponds, wet ponds, wetlands, oil grit separators and low impact developments".
- Catchment areas: the drainage area of each length of sanitary sewer, of each length of [[Combined Sewer|combined sewer]], and of each of the City's two wastewater treatment plants (Woodward Avenue and Dundas).
- Overflows: Combined Sewer Overflow Events and Wastewater Treatment Plant Bypass Events, each "tracked by timing, duration and volume" per location or per plant. Annual tables give the volume of wastewater bypassed and treated at the Woodward plant.
- Water and Wastewater, a web map of the City's water and wastewater assets.
- The descriptions of the catchment layers say that modern areas of the City have separated sewers, and older areas have combined sewers, which heavy rain or snowmelt can fill past their capacity. The City's [[Hamilton Sewer Systems (City of Hamilton - 2026)|sewer systems page]] says which parts of the city have which.

## Land, buildings and people
- Terrain and water: Contour Lines (1 m intervals, derived from 2017 digital terrain models), Watercourse, Waterbodies, Shoreline, Escarpment and Environmentally Sensitive Areas Boundaries.
- Property: Addresses (from the City's Address Information Management System, modified 2026-12-02) and Buildings. The Buildings layer was digitized from aerial photography, most residential buildings as "best-fit" rectangles, and smaller units such as sheds may not be captured.
- Boundaries: City Boundary, Community Boundaries (the six former municipalities), Ward Boundaries, Neighbourhoods, and the Urban and Rural boundaries of the Official Plan.
- Census: tables of Statistics Canada's census data for the City, most of them also by ward, among them dwellings (2016 and 2021, with period of construction), income, housing tenure and households spending 30% or more of income on shelter, and population by age and gender.
- Public Tree Inventory: City-owned trees with species, diameter at breast height and ward. Its description warns that some trees on private land may be listed as public.

## Open Data Licence
- The City grants "a worldwide, royalty-free, perpetual, non-exclusive licence to use the Data, including for commercial purposes".
- A user must include the attribution "Contains public sector Data made available under the City of Hamilton's Open Data Licence", and must not misrepresent the Data or its source or suggest the City's endorsement.
- It does not cover personal information, records not accessible under Ontario's freedom of information and health privacy acts, third-party rights the City cannot license, or the City's names, crests and logos.
- The Data is licensed "AS IS", with no warranty, and the City "does not guarantee the continued supply of the Data". The page is Version 1.1, January 2017.

## Sources
- [Open Hamilton](https://open.hamilton.ca/) — the hub, read 2026-12-14. Its home page (sha256 9482948e6c4d96741c251ddee0e7a0ea4c26cccacd0bbea2090e132b53c62346) names it Open Hamilton on the host data-spatialsolutions.opendata.arcgis.com. Its search page listed 464 items with their types, sources, licences and dates. Its DCAT catalogue at `/data.json` (sha256 714c77f23489e8e850e193040635c8729fa63b1c394e9c417a7f0205331c64a0) lists 466 items with their descriptions, keywords, formats and licences, 391 of them under the Open Data Licence. The layers' data were not downloaded
- [Open Data Licence Terms and Conditions](https://www.hamilton.ca/city-initiatives/strategies-actions/open-data-licence-terms-and-conditions) — City of Hamilton, Version 1.1 (January 2017), read 2026-12-14 (HTML sha256 b669a0ea2152383e92539832ef4c6f54ff18f0170cf0268664adacaecc8e3053)
