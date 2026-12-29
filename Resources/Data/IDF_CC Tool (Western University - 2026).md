---
Title: "IDF_CC Tool: Computerized Tool for the Development of Intensity-Duration-Frequency Curves under Climate Change"
Authors: "Slobodan P. Simonovic, Andre Schardong, Roshan Srivastav, Dan Sandink, Abhishek Gaur"
Publisher: "Institute for Catastrophic Loss Reduction"
Year: "2026"
date: "2026"
Type: "Dataset"
Topics: "Climate change"
Available from: "[idf-cc-uwo.ca](https://www.idf-cc-uwo.ca/)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e73e76da75f5d72351a66a1cb13b34f7f7c4d99ed92ffeb13f7995e3d694f916
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/IDF_CC Tool (Western University - 2026).md
---
![[IDF_CC Tool (Western University - 2026) - Cover.svg]]

A free web tool, built at Western University with the Institute for Catastrophic Loss Reduction, that produces [[Intensity-Duration-Frequency Curve|intensity-duration-frequency (IDF) curves]] for Canadian locations from historical rainfall and adjusts them for projected [[Climate Change|climate change]]. Version 9.5 (November 2026) holds more than 800 Environment and Climate Change Canada rain stations and a gridded dataset for ungauged locations, and offers two ways of projecting the curves: Equidistant Quantile Matching from projected precipitation, and temperature scaling by the Clausius-Clapeyron relationship.

## About the tool
- In the site's words, IDF_CC is "a publically available web-based intensity-duration-frequency tool to update and adapt local extreme rainfall statistics to climate change". The About page names municipal water infrastructure, water supply, water quality management and flood control as uses of IDF curves.
- It gives precipitation depths for [[Return Period|return periods]] of 2, 5, 10, 20, 25, 50, 100 and 200 years and durations of 5, 10, 15 and 30 minutes and 1, 2, 6, 12 and 24 hours, from historical data or for future climate conditions.
- IDFs for gauged locations: the Environment and Climate Change Canada stations with at least 10 years of data, the minimum ECCC uses to develop IDF curves for a location. Version 9.5 uses version 3.4 of ECCC's IDF dataset, with precipitation data up to 2025. Users can add stations from their own records.
- IDFs for ungauged locations: curves for all the durations and return periods above, taken from a gridded dataset produced for the tool and described in Gaur et al. (2020).
- Future climate data: CanDCS-M6 (26 downscaled CMIP6 global climate models, SSP1-2.6, SSP2-4.5 and SSP5-8.5, by multivariate bias correction), CanDCS-U6 (the same 26 models and pathways, by BCCAQv2) and CanDCS-U5 (24 CMIP5 models, RCP 2.6, 4.5 and 8.5).
- A free account is needed to use the tool. The User's and Technical Manuals are under its Help menu.
- Terms of use: the tool is provided "as is", without warranty, and the information "should be used at your own risk". The ECCC station data and the bias-corrected climate data it uses are publicly available from ECCC and Climate Scenarios Canada.
- To be cited as: Simonovic, S.P., A. Schardong, R. Srivastav, D. Sandink and A. Gaur (2026), IDF_CC Web-based Tool for Updating Intensity-Duration-Frequency Curves to Changing Climate – ver 9.5, Institute for Catastrophic Loss Reduction.

## What's new
- Version 9.5 (November 2026): a one-time passcode login; the [[Generalized Extreme Value Distribution|GEV distribution]] estimated by pooled frequency analysis where appropriate, borrowing information from nearby stations; an improved coherence check on every curve, so that total precipitation increases with duration and return period and intensity never increases with duration; and the gridded dataset recalculated with both.
- Version 9.0 (July 2026): the 200-year return period added, ECCC's IDF dataset version 3.4, and the gridded dataset recalibrated with the ERA5 reanalysis and the updated station data.
- Version 8.0 (March 2025): Clausius-Clapeyron temperature scaling added, with the CanDCS-M6, CanDCS-U6 and CanDCS-U5 datasets.
- Version 7.5 (June 2024): CMIP6 models bias-corrected by multivariate bias correction (MBCn).
- Version 7.0 (October 2023): custom multi-model ensembles.
- Version 6.5 (March 2023): the Gumbel distribution offered beside the GEV for updating curves; ECCC's IDF dataset version 3.3, with data up to 2021.
- Version 6.0 (February 2022): 26 CMIP6 models downscaled by BCCAQv2.
- Version 5.0 (July 2021): CMIP6 models and their Shared Socioeconomic Pathways; ECCC's dataset with data up to 2017.
- Version 4.5 (January 2021): ECCC's IDF dataset version 3.10, with data up to 2017, new stations and changed station names and codes.

## Web-Based Tool for the Development of Intensity Duration Frequency Curves under Changing Climate at Gauged and Ungauged Locations
- Schardong, Simonovic, Gaur and Sandink, *Water* 12(5), 1243, 2020: the paper the About page cites for version 4 of the tool.
- 2.1 IDF_CC Tool: version 1 went public in March 2015. It fitted the Gumbel distribution by the [[Method of Moments|method of moments]] to annual maximum precipitation series, observed and from the global climate models, and mapped quantiles between them.
- 2.2 Statistical Distributions: the Gumbel distribution, which ECCC uses as its standard for precipitation frequency analysis in Canada, with quantile $Q_T = \mu + K_T \sigma$, where $\mu$ and $\sigma$ are the mean and standard deviation of the annual extremes and $K_T$ is a frequency factor depending on the return period $T$; and the GEV distribution, fitted by L-moments.
- 2.3 IDF Curves for Ungauged Locations: preliminary estimates from atmospheric variables in reanalysis data, then bias-corrected, in five steps (Gaur et al. 2020).
- 2.4 IDF Curves under Changing Climate: historical IDF curves assume a stationary series, which the paper says is not valid under rapidly changing conditions. The Equidistant Quantile Matching method takes the change in a climate model's distribution of annual maxima between its baseline and future periods and applies it to the observed sub-daily maxima.
- 2.5 Updating IDFs for Ungauged Locations: a modified Equidistant Quantile Matching applied to the gridded curves.
- 2.6 Statistically Downscaled Global Climate Models: 24 models downscaled by BCCAQv2, for RCP 2.6, 4.5 and 8.5.
- 3 IDF_CC Tool Implementation: a decision support system with a GIS user interface, a model base and a database.
- 5 Conclusions: IDF curves are used in Canada for stormwater and wastewater systems, detention ponds, culverts, bridges, dams, pumping stations, roads and master drainage planning.

## Sources
- [IDF_CC Tool 9.5 (Western University and ICLR)](https://www.idf-cc-uwo.ca/) — the home page, read 2026-12-14 (sha256 b17efb7ed8b654c3a38a98f9fc4822613ee7ba57d76ac7f3319b8b11ab0bb80e): the description, the station count, the two projection methods and the citation
- [About the IDF_CC tool](https://www.idf-cc-uwo.ca/About) — read 2026-12-14 (sha256 7d826c6e365b8a7054d1145182fea91cc013a24fc95c7352a7fe8ded1f54242b): uses, return periods, durations, the two modules, the climate datasets and the research team
- [What's new](https://www.idf-cc-uwo.ca/Whatsnew) — read 2026-12-14 (sha256 d62be19325e017e5cb55e32f0d63b6c843cf0ed287b4a2ce0696ed1394fb3dc4): versions 4.5 to 9.5
- [Terms of use](https://www.idf-cc-uwo.ca/Termsofuse) — read 2026-12-14 (sha256 751da153148513daeae7a04fb65c0abf5b51f04fceff4865cef9fcdee3dbb809): the warranty disclaimer and the data sources
- [Manuals](https://www.idf-cc-uwo.ca/Manuals) — read 2026-12-14 (sha256 a0deca5f13c9faf52809043819d87e8808f59b54f6dd6298c4bdeee0494876fd): the two manuals it lists; the PDFs it links answered with the login page, so neither manual was read
- [Schardong, Simonovic, Gaur and Sandink, Web-Based Tool for the Development of Intensity Duration Frequency Curves under Changing Climate at Gauged and Ungauged Locations (Water, 2020)](https://doi.org/10.3390/w12051243) — the article's HTML, read 2026-12-14 (sha256 4a20bc209fb4b4bbf9f252a6e1a7a63c72ff66c07c2e125a296fc459e79b4da9): sections 2.1 to 2.6, 3 and 5
