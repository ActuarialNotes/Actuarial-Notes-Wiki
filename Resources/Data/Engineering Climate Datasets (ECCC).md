---
Title: "Engineering Climate Datasets"
Authors: "Environment and Climate Change Canada"
Publisher: "Environment and Climate Change Canada"
Year: "2026"
date: "2026"
Type: "Dataset"
Topics: "Climate change"
Available from: "[climate.weather.gc.ca](https://climate.weather.gc.ca/prods_servs/engineering_e.html)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:73c71c3513cf92a0ab512a7100caf3a2fb68c5c207870095b1c0016d3a2ea973
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Engineering Climate Datasets (ECCC).md
---
![[Engineering Climate Datasets (ECCC) - Cover.svg]]

Environment and Climate Change Canada's page of climate datasets for engineering: short-duration rainfall [[Intensity-Duration-Frequency Curve|Intensity-Duration-Frequency]] (IDF) files for about 600 locations across Canada, the Canadian Weather Energy and Engineering Datasets (CWEEDS) and the Canadian Weather Year for Energy Calculation (CWEC). The IDF files give rainfall amounts and rates for durations from 5 minutes to 24 hours at [[Return Period|return periods]] of 2 to 100 years, fitted to each station's annual maxima, and are updated about every two years. The page read was modified on 2026-11-30.

## Intensity-Duration-Frequency (IDF) Files
- The latest short-duration rainfall IDF statistics as tables and graphs with their documentation, reached through a station finder or downloaded for each province and territory; historical versions are also kept. Updates come approximately every two years, depending on the data.
- The documentation, *Documentation on Environment and Climate Change Canada Rainfall Intensity-Duration-Frequency (IDF) Tables and Graphs* (February 2019), says the statistics are "often used for sizing and design of hydrological structures", such as roof rain loads and drainage, road culverts and municipal storm sewers.

### What the IDF files hold
- An extreme value analysis of at least 10 years of rate-of-rainfall observations, for durations of 5, 10, 15 and 30 minutes and 1, 2, 6, 12 and 24 hours, at return periods of 2, 5, 10, 25, 50 and 100 years, with confidence intervals for the rates.
- A return period is "the reciprocal of the annual probability that an event occurs or is exceeded", so a 50-year event has a 2% chance of being equalled or exceeded in any year.
- The amounts and rates come from fitting each duration's annual maximum series to the Gumbel extreme value distribution by the [[Method of Moments|method of moments]].
- The data are mostly from tipping bucket rain gauges, supplemented since the mid-1990s by weighing gauges at automatic stations for durations over an hour. A few curves come from Fischer & Porter gauges, last produced in 1991.
- The curves are point estimates for the station, not for wider areas such as river basins, and "do not explicitly incorporate any projected future trends due to a changing climate".

### Files and formats
- Tables in text files, graphs in PDF and PNG, named by version, production date, province, climate station identifier and name. Graphs include the IDF curve, return level graphs, [[Quantile Plot|quantile-quantile]] graphs and trend graphs.
- Two metadata files list the locations included and those excluded for too few years of data. Three results files give, for each of the 54 combinations of return period and duration, the amounts (mm), the rates (mm/h) and the 95% [[Confidence Interval|confidence interval]] of each rate; -99.9 marks fewer than 10 years.
- A fixed-column data file gives each station's annual maximum rainfall for each of the nine durations, year by year.

### Appendix: return level, quantile-quantile and trend graphs
- A return level graph plots the fitted Gumbel line, its 95% confidence intervals and the annual maxima at their empirical return periods. A Q-Q graph plots each observation's empirical probability against the fitted one; points near the 1:1 line mean a good fit.
- A trend graph tests each duration's annual maximum series for a trend at the 5% significance level, marked none, increasing or decreasing.

## Canadian Weather Energy and Engineering Datasets (CWEEDS)
- Updated in July 2020: 564 Canadian locations (492 in the 2016 release), the period extended to 2017. All 95 locations north of 58° N now take solar data from a northern gridded data set derived from polar-orbiting satellites.
- The 2016 release took solar values mainly from satellite-derived estimates by SUNY, at about 10 km grid spacing for 1998 to 2014, where the earlier files used the MAC3 model from cloud observations.

## Canadian Weather Year for Energy Calculation (CWEC)
- 564 datasets, each twelve Typical Meteorological Months chosen from up to 30 years of CWEEDS hourly data by comparing monthly means with long-term means of radiation, temperature, dew point and wind speed.

## Sources
- [Engineering Climate Datasets](https://climate.weather.gc.ca/prods_servs/engineering_e.html) — the page's description of the IDF files, CWEEDS and CWEC; date modified 2026-11-30, read on 2026-12-14 (HTML, sha256 efcb56ca90b383902bfa861fe80feca1d73e21276d1933bafce3679676efef46), in full.
- [Documentation on Environment and Climate Change Canada Rainfall Intensity-Duration-Frequency (IDF) Tables and Graphs](https://collaboration.cmc.ec.gc.ca/cmc/climate/Engineer_Climate/IDF/Documentation_and_Guidance/Notes_on_EC_IDF.pdf) — what the IDF files hold, how they are fitted and their file formats; February 2019, 12 pages, read on 2026-12-14 (PDF, sha256 75e9f831d6f18bfe61abf88840d0db9a5cf5ca517697191ace1f7c8a23229d90), in full. The IDF archive itself (version 3.40, 665 MB) was listed but not downloaded.
