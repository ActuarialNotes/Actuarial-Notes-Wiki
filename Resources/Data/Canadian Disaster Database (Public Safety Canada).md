---
Title: "Canadian Disaster Database"
Authors: "Public Safety Canada"
Publisher: "Public Safety Canada"
Year: "2026"
date: "2026"
Type: "Dataset"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:09bef4492e44b718bbc0209ea55a3183c94738f81b84f7ab04bf7e0db110fec4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Canadian Disaster Database (Public Safety Canada).md
---
![[Canadian Disaster Database (Public Safety Canada) - Cover.svg]]

Public Safety Canada's record of more than 1,000 natural, technological and conflict events since 1900 that have directly affected Canadians. In the publisher's words, the Canadian Disaster Database (CDD) describes where and when a disaster occurred, the number of injuries, evacuations and fatalities, and an estimate of the costs. It can be searched on Public Safety Canada's site and downloaded from the Open Government Portal as a spreadsheet under the Open Government Licence – Canada. The current extract, published 2026-02-10, runs to events starting in December 2022.

## The Canadian Disaster Database
- Public Safety Canada's page (modified 2026-03-13) describes detailed disaster information on more than 1,000 natural, technological and conflict events (excluding war) that have happened since 1900 at home or abroad and that have directly affected Canadians.
- The CDD tracks significant disaster events that meet one or more of these criteria:
    - 10 or more people killed
    - 100 or more people affected/injured/infected/evacuated or homeless
    - an appeal for national/international assistance
    - historical significance
    - significant damage/interruption of normal processes such that the community affected cannot recover on its own
- It describes where and when a disaster occurred; the number of injuries, evacuations and fatalities; and an estimate of the costs.

## Accessing the CDD on Open Government Portal
- The CDD can be downloaded through the Open Government Portal as a spreadsheet of tabular data. It includes geospatial information that can be viewed in external mapping tools and software.

## Information about data in the CDD
- The CDD is reviewed and updated periodically, to add events that have occurred since the last update and to reflect new information about past disasters.
- There is no standardized guideline for collecting cost and loss data. Financial data can take years to finalize, and estimates are sometimes provided to keep the database current, so information for recent events should be considered preliminary, possibly incomplete and subject to change.
- Events are added only after financial data has stabilized, typically some years after they have concluded. The portal record says the CDD shares information once an event has fully concluded, when insurance and disaster recovery payment information is available.
- The CDD may not be suitable for comparative analysis, because of differences in jurisdictional responsibilities, the type of data available, and how it is collected and used over time.

## CDD data sources
- Sources include federal institutions, provincial and territorial governments, non-governmental organizations and publicly available data.
- The CDD aggregates and displays data, and should not be considered a primary data source in itself.

## Normalization of costs
- Cost data is shown in the dollars of the year the event took place or the year the specific payment was made.
- Normalization is used to compare cost data from different periods, for example to see whether costs have increased or whether mitigating measures have lowered them. The CDD uses the [[Inflation|Consumer Price Index]] to normalize cost data.
- The 1914 CPI must be used for events before 1914, and the CPI cannot be applied to the current year: for up-to-date costs, enter last year.
- The search page's *Consumer Price Index Normalization* step displays the *Estimated Total Cost* in the dollars of a year the reader chooses; by default it is shown in the dollars of the event's year. The downloadable extract carries no normalized cost column.

## Disclaimer
- The information is sourced from outside parties and may not be accurate. Canada makes no representation or guarantee that the data may be relied upon for any use, and accepts no liability for inaccuracies, errors or omissions.
- The CDD may contain material subject to licensing requirements or copyright restrictions that may not be reproduced, published, distributed or transferred without the consent of the author.

## Reference Table for Symbols and Definitions
- Each event type has a hazard group, a sub-group, a two-letter abbreviation, a map symbol and a definition (page modified 2023-11-20). The groups are Natural (Biological; Meteorological - Hydrological; Geological), Conflict (Arson, Civil Incidents, Hijackings, Terrorist) and Technological (Explosion, Fire, Hazardous Chemicals, Infrastructure Failure, Accident-Transportation, Space Events/Incidents).
- Flood (FL): floods result when natural drainage channels, or human-made facsimiles, cannot convey all the water supplied to them, so that excess water spills over the banks and inundates the surroundings; the overflow may be caused by ice jamming, snowmelt (spring freshet) or snowmelt plus rain.
- The flood definition sends three kinds of flooding elsewhere: flooding caused by hurricanes or tropical storms is a Hurricane (HU); coastal flooding caused by storm surges is a Storm Surge (SS); and intense, short, localized precipitation that exceeds the drainage capacity of local infrastructure (sewers) is Storms and Severe Thunderstorms (ST).
- Symbols marked with an asterisk were inspired or borrowed in part from the United States Federal Geographic Data Committee's Homeland Security Working Group Symbology Reference Table.

## Search Canadian Disaster Database
- The search page (modified 2025-04-28) takes a location (all of Canada, a province or territory, International, or an area drawn on the map), one or more event types, and a period within a record that spans 1900 to the present.
- Optional criteria filter on Number of Fatalities, Number of Injured / Infected, Number of Evacuees and Estimated Total Cost.
- Results sort by Event Start Date, Fatalities, Injured / Infected, Evacuated or Estimated Total Cost.

## Open Government Portal record
- Title: *Canadian Disaster Database*. Organization: Public Safety Canada; contributor: the Canadian Disaster Database Secretariat. Licence: Open Government Licence – Canada.
- Dates: published 2001-01-01, released on the portal 2013-06-18, modified 2026-02-10; time period 1900-01-01 to 2022-01-01; update frequency annual.
- The description repeats the inclusion criteria and the notes above, and lists among the fields the CDD can support earth sciences, agriculture, climate change, epidemiology, land use planning, insurance and investment.
- Resources: two spreadsheets (XLSX), *CDD_Extract_2022_EN* (file `cdd-extract-1.xlsx`) and *CDD_Extract_2022_FR* (file `extrait-de-bdc.xlsx`), both published 2026-02-10.

## CDD extract
- The English workbook has one sheet, *CDD EXTRACT*, with one row per event: 1,489 rows, event start dates from 1900-01-10 to 2022-12-22.
- Columns, as headed: `EVENT_ID`, `EVENT_CATEGORY_NAME` (Disaster or Incident), `EVENT_GROUP_NAME`, `EVENT_SUBGROUP_NAME`, `EVENT_TYPE` (the reference table's abbreviation), `EVENT_TYPE_DESCRIPTION`, `MAGNITUDE`, `EVENT_START_DATE`, `EVENT_END_DATE`, `INJURED`, `DEAD`, `EVACUATED`, `PLACE`, `COMMENT` (a narrative of the event), `TOTAL_COST`, `OGD_COSTS`, `MUNICIPAL_COSTS`, `FED_DFAA_PAYMENTS`, `PROV_DFAA_PAYMENTS`, `PROV_DEPT_PAYMENTS`, `INSURANCE_PAYMENTS`, `NGO_PAYMENTS`, `UTILITY_PEOPLE_AFFECTED`, `GEOG_OBJ` (a point or polygon) and `PROVINCES_AFFECTED / PROVINCES AFFECTÉES`.
- `FED_DFAA_PAYMENTS` and `PROV_DFAA_PAYMENTS` are the federal and provincial payments under the [[Disaster Financial Assistance Arrangements]]; `INSURANCE_PAYMENTS` is the [[Catastrophe Loss|insured loss]] where one is recorded. A missing figure is written `NULL`.
- Read off the file: 344 rows are of type FL (Flood), the most of any type; `TOTAL_COST` is filled on 592 rows, `FED_DFAA_PAYMENTS` on 485 and `INSURANCE_PAYMENTS` on 157.

## Sources
- [The Canadian Disaster Database (Public Safety Canada)](https://www.publicsafety.gc.ca/cnt/rsrcs/cndn-dsstr-dtbs/index-en.aspx) — the database's page, read 2026-12-14 (sha256 c5b93b81ea39e3bf087989df629c0c1c44686297c263577036ac6b6f358781d6, date modified 2026-03-13): the inclusion criteria, what the CDD describes, the notes on its data and sources, normalization and the disclaimer
- [Reference Table for Symbols and Definitions (Public Safety Canada)](https://www.publicsafety.gc.ca/cnt/rsrcs/cndn-dsstr-dtbs/rfrnc-tbl-smbls-dfntns-en.aspx) — read 2026-12-14 (sha256 5605333bc8a0695fde055b822f9b2646f5e133afbb984727c9848c041a1c0414, date modified 2023-11-20): the hazard groups, event types and the flood definition
- [Search Canadian Disaster Database (Public Safety Canada)](https://cdd.publicsafety.gc.ca/) — the search page, read 2026-12-14 (sha256 beee522999f3bb46ce38a9dcf06712b29da1a9a29b533763f6263f4f0fdfa344, date modified 2025-04-28): the search criteria, the CPI normalization step and the sort options; no search was run
- [Canadian Disaster Database (Open Government Portal)](https://open.canada.ca/data/en/dataset/1c3d15f9-9cfa-4010-8462-0d67e493d9b9) — the dataset record, read 2026-12-14 through the portal's API (sha256 of the JSON response a05daa7b408327a71bac0801efeb70449c39d5e667d3b7902c44d3e3a072f33c): description, licence, dates, time period, update frequency and resources
- [CDD_Extract_2022_EN (Open Government Portal)](https://open.canada.ca/data/dataset/1c3d15f9-9cfa-4010-8462-0d67e493d9b9/resource/c701e05e-4554-4c96-b7c9-0ec4a845fe91/download/cdd-extract-1.xlsx) — the English workbook, downloaded 2026-12-14 (sha256 1321a40003599b690e8970d422177582c67db1323dbf4cc6d5e02cbcc0eb0f2a): the sheet, its columns, the row count, the date range and the counts above; the French workbook was not downloaded
