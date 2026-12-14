---
Title: "Redhill Creek at Hamilton (02HA014)"
Authors: "Water Survey of Canada"
Publisher: "Environment and Climate Change Canada"
Year: "2026"
date: "2026"
Type: "Dataset"
Code: "02HA014"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:4367fcc74176d8e9e4a17332d83c86912be1f04febb2c635275126b9d8ef86fa
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Redhill Creek at Hamilton Hydrometric Station 02HA014 (Water Survey of Canada).md
---
![[Redhill Creek at Hamilton Hydrometric Station 02HA014 (Water Survey of Canada) - Cover.svg]]

The Water Survey of Canada's record of daily flow and water level for station 02HA014, Redhill Creek at Hamilton, Ontario. In HYDAT, the national water data archive, the station is active and transmits in real time; its flow record runs from 1977 to 2024 with gaps, its water level record from 2002 to 2024, and a sediment record from 1985 to 2001. The gross drainage area is 47.66 km², and the archive records the flow as natural, not regulated. Environment and Climate Change Canada publishes the archive under the Open Government Licence – Canada.

## Station
- Name and number, as HYDAT and the hydrometric-stations collection print them: *REDHILL CREEK AT HAMILTON*, 02HA014, in Ontario. Agreements and other documents may write it *Red Hill Creek*; the archive writes *Redhill*.
- Location: latitude 43.24097, longitude −79.77389.
- Drainage area: 47.66 km² gross. No effective drainage area is recorded.
- Regulation: recorded as natural (the regulation table's flag is 0, with no years given).
- Hydrometric status: Active. Sediment status: Discontinued.
- Real-time: yes. The station is not part of the Reference Hydrometric Basin Network.
- Contributor and operator: Water Survey of Canada; regional office, Burlington.
- Datum: an assumed datum. HYDAT gives a conversion factor of 64.879 to the Canadian Geodetic Vertical Datum 2013 (epoch 2010).

## Period of record
- Flow: 1977 to 2024, a record length of 41 years. Daily flows are archived for 1977 to 1990, 1992 to 2003, 2009 to 2015 and 2017 to 2024; 1977 holds December only, with no values.
- Water level: 2002 to 2024, a record length of 19 years. Daily levels are archived for 2002, 2003 and 2008 to 2024.
- Sediment: instantaneous samples from 1985 to 2001, a record length of 14 years, by depth integration.
- Operation: flow and water level by a continuous recorder; sediment by manual, miscellaneous sampling.
- The water level record before and after the 2003 to 2008 break sits on different scales: monthly means near 1.8 to 1.9 m in 2002 and near 11 m from December 2008. The archive's remarks below record the closing and the reactivation but say nothing about the change of scale.

## Station remarks
- The archive's annual remarks for the station, in its words, follow.
- 1990: "Discontinued Dec 31, 1990." (an annual sediment remark)
- 2003: "Station discontinued Aug 25, 2003."
- 2008: "Station re-activated 2008 after construction of Red Hill Creek Expressway finished. Official install date was Sept 22, 2008, but due to a nitrogen leak, data begins Nov 12, 2008."
- 2014: "Periods of unusable water levels and estimated discharges due to equipment problems."
- 2015: "Water levels unusable July 1 - July 29, 2015 and discharges estimated. Min inst. water level not valid. Discharge unavailable Sept 11 to Dec 31, 2015 due to in-channel construction and re-definition of rating curve. 2015 daily and inst. discharges not valid."
- 2016: "Discharges not available in 2016 due to channel construction and re-definition of rating curve in 2015."
- 2017: "Max inst. discharge not valid - occurs during period of estimation."
- 2019: "Max inst. and daily water levels not valid due to unusable data and uncertainty with ice and slush conditions."
- 2020: "Water levels not available September 28- November 4, 2020 due to equipment malfunction. Discharges estimated."
- 2021: "Water levels not available September 17- October 24, 2021 due to equipment malfunction. Discharges estimated. Max daily water level and daily discharges not valid as they may have occured during period of estimation."

## Data series
- Daily mean water level and discharge: 14,945 daily rows in the hydrometric-daily-mean collection, from 1977-12-01 to 2024-12-31.
- Monthly mean water level and discharge: 491 months from 1977-12 to 2024-12, of which 469 carry a discharge and 187 a water level.
- Annual maximum and minimum daily values: 57 station-years, 39 of discharge (1978 to 2024) and 18 of water level (2002 to 2024).
- Annual maximum and minimum instantaneous values: 85 rows; water levels are given in metres to the millimetre.
- Real-time data are provisional. Water Office's disclaimer says near real-time data "are preliminary and have been transmitted automatically with limited verification and review for quality assurance", and that later checks "may result in differences between what is currently displayed and what will become the official record". The official products are water level and discharge.

## Getting the data
- HYDAT, the national water data archive: a SQLite or Microsoft Access database of station metadata and daily and monthly means of flow, water levels and sediment concentrations, with peaks and extremes for some sites. Its release notes say it is updated quarterly; the release read here is dated October 19, 2026.
- The MSC GeoMet OGC API (api.weather.gc.ca): the station and its daily, monthly, annual and peak series as GeoJSON collections.
- Water Office (wateroffice.ec.gc.ca): the station's historical and real-time pages, reached through the disclaimer.

## Licence and use
- The Open Government Portal records for the hydrometric data (*Surface Water Quantity and Sediment Transport*; *Environment Canada Water Level Data, 1850-*) carry the Open Government Licence – Canada.
- Water Office's disclaimer: the information "is considered public information and may be distributed or copied"; "No agency or individual can bundle the raw information and resell the raw information", though value added may be charged for; and "An appropriate byline acknowledging Environment Canada is required."

## Sources
- [Hydrometric stations collection, item 02HA014 (MSC GeoMet, ECCC)](https://api.weather.gc.ca/collections/hydrometric-stations/items/02HA014?f=json) — read 2026-12-14 (sha256 9143b20a19c4543b592fd7edd90b470b60aa33d391525fb3e81ca5dff30ce565): name, province, status, contributor, datum, real-time and RHBN flags, gross drainage area, coordinates
- [Hydrometric-stations collection description (MSC GeoMet, ECCC)](https://api.weather.gc.ca/collections/hydrometric-stations?f=json) — read 2026-12-14 (sha256 52d63338391c614e16d91749a378b2e5c501d51336b7fc7c393c0a9336b6d46f): the links to Water Office, HYDAT and the download directory
- [Daily mean collection for 02HA014 (MSC GeoMet, ECCC)](https://api.weather.gc.ca/collections/hydrometric-daily-mean/items?STATION_NUMBER=02HA014) — read 2026-12-14, first and last rows by date (sha256 20314dcb1d57d5a0983ae99405bf0e19c1255ed596df02dd07d4c0aeed36237f and 37da9b549df00f4b8c330d15fb9a78ecc5502a72da98315819731db2e900d1bb): row count and date span
- [Monthly mean collection for 02HA014 (MSC GeoMet, ECCC)](https://api.weather.gc.ca/collections/hydrometric-monthly-mean/items?STATION_NUMBER=02HA014) — read 2026-12-14 (sha256 ec229da21697e9cf6e66731d96a3dcb3c26ba641c77dd17f01c4e83f6b530c73): months with discharge and water level
- [Annual statistics collection for 02HA014 (MSC GeoMet, ECCC)](https://api.weather.gc.ca/collections/hydrometric-annual-statistics/items?STATION_NUMBER=02HA014) — read 2026-12-14 (sha256 6e0c061eae3201b9c66a67f2953f896563d241da2e8cd0bdacb505b24eab794c): years of annual maximum and minimum daily values
- [Annual peaks collection for 02HA014 (MSC GeoMet, ECCC)](https://api.weather.gc.ca/collections/hydrometric-annual-peaks/items?STATION_NUMBER=02HA014) — read 2026-12-14 (sha256 08af4f2c7809f04317c6ecd6f0cf51e20c9d1d972af64caff051c3dee5784bd1): row count and units
- [HYDAT, SQLite release of October 19, 2026 (Water Survey of Canada)](https://collaboration.cmc.ec.gc.ca/cmc/hydrometrics/www/Hydat_sqlite3_20261019.zip) — downloaded 2026-12-14 (sha256 of the zip 644d0b262963a0dd48ac25cd960d3194f02d993eed9aba8cf84f99523c602ed4): the STATIONS, STN_REGULATION, STN_DATA_RANGE, STN_DATA_COLLECTION, STN_OPERATION_SCHEDULE, STN_REMARKS, STN_DATUM_CONVERSION, DLY_FLOWS and DLY_LEVELS rows for 02HA014, read with the archive's own code tables
- [HYDAT release notes, October 19, 2026 (Water Survey of Canada)](https://collaboration.cmc.ec.gc.ca/cmc/hydrometrics/www/HYDAT_ReleaseNotes_20261019_EN.pdf) — read 2026-12-14 (sha256 b9e3f8b2e02e0e62864b03813aa5e5ab1fe59ac820dad9c19bca0bb06360facf): what the archive holds and its quarterly updates
- [Disclaimer for Hydrometric Information (Water Office, ECCC)](https://wateroffice.ec.gc.ca/report/historical_e.html?stn=02HA014) — the station's historical page answers with this disclaimer first; read 2026-12-14 (sha256 935973c4ba7d578f37eeb6d4d78758b0cb01b64329d20c5ec0716a1304d35c54, date modified 2026-12-04). The station page behind it was not read
- [Surface Water Quantity and Sediment Transport (Open Government Portal)](https://open.canada.ca/data/en/dataset/29df4910-c400-41c9-9f09-262f1d7b8525) — read 2026-12-14 through the portal's API (sha256 of the JSON response 2e31f3caf88ce7baf947ef5c0844cfe5bb8be905f131e1daee4ea38f63c4a20d): publisher and licence
- [Environment Canada Water Level Data, 1850- (Open Government Portal)](https://open.canada.ca/data/en/dataset/9128b287-7659-49d9-8445-7d69fd5a2d77) — read 2026-12-14 through the portal's API (sha256 of the JSON response 32b6ecd6d920109f693c5272ac13379966401d47e500da9eb8536d5edfa40817): publisher and licence
