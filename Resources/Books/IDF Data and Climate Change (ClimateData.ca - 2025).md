---
Title: "IDF Data and Climate Change"
Authors: "ClimateData.ca"
Publisher: "ClimateData.ca"
Year: "2025"
date: "2025"
Type: "Guide"
Topics: "Climate change"
Available from: "[climatedata.ca](https://climatedata.ca/resource/idf-data-and-climate-change/)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d6295f075468a3e8966af1c754c2aa24bd7dfe9028edcd5f4b4d983d24f0ef08
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Books/IDF Data and Climate Change (ClimateData.ca - 2025).md
---
![[IDF Data and Climate Change (ClimateData.ca - 2025) - Cover.svg]]

A ClimateData.ca Learning Zone article on integrating climate change into short-duration rainfall IDF data, with a worked example. It is one article of the module *Extreme Precipitation: Intensity-Duration-Frequency (IDF) Curves*, in the Article format, with a time to completion of 5 minutes. Its opening says it is not appropriate to use IDF data based on historical information alone for long-term planning, and that Environment and Climate Change Canada (ECCC) recommends a scaling methodology for short-duration rainfall IDF data, which the article describes.

## Summary
- Short-duration rainfall data, or Intensity-Duration-Frequency (IDF) data, are described as an important tool for decision-making about the risks of extreme precipitation.
- Because [[Climate Change|climate change]] is expected to increase extreme rainfall in Canada, IDF data based on historical observations alone are not appropriate for long-term decision-making, so ECCC recommends a scaling methodology.
- Climate change-scaled IDF data based on the methodology are available for all IDF stations on the ClimateData.ca Variable page, where a station is clicked to download full datasets or a Quick Start zipped file.
- Climate change has intensified extreme rainfall events in North America and is projected to do so further. Projecting the rainfall metrics shown on IDF figures remains challenging because of sparse extreme rainfall observations, the difficulty of modelling local extreme rain events, and climate variability.
- Climate models and statistical tools both have limits in projecting future short-duration rainfall, as described in the site's *Primer on Climate Change and Extreme Precipitation* and in more detail in CSA W231:25, "Developing and interpreting intensity-duration-frequency (IDF) information under a changing climate", with guidance for practitioners.
- A relationship between warming temperatures and precipitation extremes gives an alternate means of adjusting historical IDF curves. This "temperature scaling" method is described in CSA W231:25 and is being used to develop future rainfall estimates for the National Building Code of Canada and the Canadian Highway Bridge Design Code.
- Temperature scaling still requires careful consideration of uncertainty: local temperature change projections depend on future emissions, climate model choices and natural variability, and the historical IDF data underneath any future estimate may themselves be less than ideal estimates of past rainfall extremes.
- For these reasons the climate change-scaled IDF data on ClimateData.ca were developed using an ensemble of climate models, and the datasets include multiple emissions scenarios, time periods, percentiles and confidence intervals.
- ECCC suggests the following method for estimating future changes to the extreme rainfall magnitudes described on IDF curves:
    1. For the location of interest, download historical IDF curve data from ClimateData.ca, or develop them following guidance from ECCC and CSA W231:25, and read off the historical estimated rainfall intensity $R_C$ for the storm duration and return period of interest.
    2. Choose a future timeframe and emissions scenario and, from ClimateData.ca, the Climate Atlas of Canada or the Climate Resilient Buildings and Core Public Infrastructure data, find the long-term (30-year mean) annual mean temperature change $\Delta T$ for the location, timeframe and scenario, using results from an ensemble of climate models.
    3. Compute the future estimated rainfall intensity $R_P = R_C \times 1.07^{\Delta T}$.

## Integrating Climate Change into IDFs: A Worked Example
- The example's goal is to estimate the change in intensity of 1-in-100-year rainfall, for a 1-hour storm duration, for the design of a new Canadian infrastructure project expected to last 50 years.
- Step 1: Obtain a historical estimate of 1-in-100-year rainfall for 1-hour storms
    - Download ECCC's historical IDF baseline information from the ClimateData.ca IDF map, choosing the closest available station with a long record of rainfall observations, and identify its historical 1-in-100-year 1-hour storm intensity.
- Step 2: Estimate change in temperature for your location, for 50 years in the future
    - Download historical and future annual average temperatures for the station's location from the Climate Atlas, or another suitable resource, for an ensemble of climate models under RCP4.5 and RCP8.5. From the Climate Atlas this is a location's climate summary report, Variable "Mean Temperature" and display "Time Series", whose "Climate model data" link gives two CSV files of multi-model RCP 4.5 and RCP 8.5 projections.
    - For each climate model and RCP scenario, the historical temperature is a 30-year average annual temperature centred in the middle of the observational period used to build the original historical IDF curves.
    - The future temperature is the 30-year average annual temperature for 2061–2090. That period brackets 2070, the estimated end of life of a building constructed in 2020 with a 50-year design lifetime.
    - Temperature change = Future Temperature − Historical Temperature, for each model and scenario.
- Step 3: Estimate change in extreme rainfall for your location, for 50 years in the future
    - For each climate model and RCP scenario, compute the future 1-hour 1-in-100-year intensity $R_P = R_C \times 1.07^{\Delta T}$, with $R_C$ the historical intensity from the IDF curve and $\Delta T$ that model's temperature change.
    - Aggregate the future intensities for each RCP scenario into summary statistics for risk-based decision-making, for example the 10th, 50th and 90th [[Percentile|percentiles]].
    - Choose the future extreme rainfall value that fits the asset's risk thresholds. Where rainfall consequences to infrastructure are severe, the article suggests considering the upper end of the projected RCP 8.5 1-hour 1-in-100-year intensities for design.
- The article ends by pointing to the module's other articles, *IDF Curves 101* and *Best Practices on Using IDF Curves*, and to the Climate Services Support Desk for questions.

## Sources
- [IDF Data and Climate Change (ClimateData.ca)](https://climatedata.ca/resource/idf-data-and-climate-change/) — the article, read 2026-12-14 (sha256 3468b55aeeb8ee22a24e83aed7a1def077062acd7308862bd0dd8d4077c4af37, the HTML page): its lead, Summary, the ECCC method and the worked example. The page prints no author and no date; the site's own record of the page (`/wp-json/wp/v2/resource/4862`) gives it as published 2021-09-13 and last modified 2025-10-21, which is the year used here. The page footer lists the organisations the ClimateData.ca project was undertaken with the support of, by logo: ECCC, Luqia, Evolving Web, ClimateWest, CLIMAtlantic, ORCCA-CRACO, Ouranos, the Pacific Climate Impacts Consortium and the Prairie Climate Centre.
