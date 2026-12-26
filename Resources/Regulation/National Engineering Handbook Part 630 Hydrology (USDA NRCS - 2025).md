---
Title: "National Engineering Handbook, Part 630 – Hydrology"
Authors: "USDA Natural Resources Conservation Service"
Publisher: "USDA Natural Resources Conservation Service"
Year: "2025"
date: "2025"
Type: "Guideline"
Code: "210 NEH Part 630"
Available from: "[directives.nrcs.usda.gov](https://directives.nrcs.usda.gov/sites/default/files2/1712930634/Part%20630%20-%20Hydrology.pdf)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6481608ab87f7ddd5fe1162c752c8b138303dafca5c4f7773816274f5d3effb3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Regulation/National Engineering Handbook Part 630 Hydrology (USDA NRCS - 2025).md
---
![[National Engineering Handbook Part 630 Hydrology (USDA NRCS - 2025) - Cover.svg]]

The hydrology part of the US Natural Resources Conservation Service's National Engineering Handbook, published as separate documents on NRCS's directives site. Its curve number method estimates how much of a storm's rainfall becomes direct runoff from the rainfall depth and one curve number for the watershed. In 2025 NRCS reissued chapter 9 as Subpart E, "Runoff Curve Numbers" (amended June 2025), and chapter 10 as Subpart H, "Estimation of Direct Runoff from Storm Rainfall" (amended August 2025). The part's index still lists the 22 chapters, its footer reading "Amend. 90, Mar. 2020".

## Chapters
- The index (Title 210 – Engineering, Handbooks, National Engineering Handbook, Part 630 – Hydrology) links each chapter's PDF. Where it prints a chapter's date, it is given here.
- Chapter 1 Introduction (09/1997)
- Chapter 2 Watershed Project Evaluation Procedures
- Chapter 3 Preliminary Investigations (11/2010)
- Chapter 4 Storm Rainfall Depth and Distribution (08/2019)
- Chapter 5 Streamflow Data (3/2020)
- Chapter 6 Stream Reaches and Hydrologic Units (11/2015)
- Chapter 7 Hydrologic Soil Groups
- Chapter 8 Land Use and Treatment Classes (06/2002)
- Chapter 9 Hydrologic Soil-Cover Complexes
- Chapter 10 Estimation of Direct Runoff from Storm Rainfall
- Chapter 11 Snowmelt
- Chapters 12 and 13: their headings do not display in the index; the sections listed after chapter 11, 630.1300 to 630.1307, cover area inundated methods.
- Chapter 14 Stage Discharge Relations
- Chapter 15 Time of Concentration
- Chapter 16 Hydrographs
- Chapter 17 Flood Routing
- Chapter 18 Selected Statistical Methods
- Chapter 19 Transmission Losses
- Chapter 20 Watershed Yield
- Chapter 21 Design Hydrographs
- Chapter 22 Glossary (2/2012)

## Subparts
- Subparts E and H name the other subparts they refer to: B "Storm Rainfall Depth and Distribution", C "Hydrologic Soil Groups", D "Land Use and Treatment Classes", G "Hydrographs", I "Snowmelt", J "Hydrologic Effects of Land Use and Treatment", K "Stream Reaches and Hydrologic Units" and L "Streamflow Data".

## Subpart E Runoff Curve Numbers
- 630.60 General
    - A hydrologic soil-cover complex is the combination of a hydrologic soil group (the soil, Subpart C) and a land use and treatment class (the cover, Subpart D). Each complex is assigned a runoff curve number (CN).
    - The CN indicates the runoff potential of a complex while the soil is not frozen; a higher CN means a higher runoff potential.
- 630.61 Determinations of Complexes and Curve Numbers
    - A. Agricultural Land: figure 630E-1 gives the curve numbers. They were developed from watersheds lying in a single complex, generally under 1 square mile, using storms of one day or less that produced the annual floods. The figure has not changed significantly since it was built in 1954, apart from curve numbers added for crop residue cover. Impervious areas and water surfaces not listed are always assigned CN 98.
    - B. National and Commercial Forest: Forest-Range. Figures 630E-2 and 630E-3 give forest-range curve numbers in the Western United States, and figure 630E-4 those for arid and semiarid rangelands.
    - C. Urban and Residential Land: figure 630E-5, built on the assumptions that pervious urban areas are equivalent to pasture in good hydrologic condition and that impervious areas have CN 98 and are directly connected to the drainage system.
    - D. Connected Impervious Areas: an impervious area is connected if its runoff flows directly into the drainage system, or runs as shallow concentrated flow over a pervious area and then into it. Figures 630E-6 and 630E-9 give composite curve numbers with connected and with unconnected impervious area.
- 630.62 Acknowledgements
    - Victor Mockus prepared the original, chapter 9 of Section 4 of the handbook, in 1964; the NRCS/ARS Curve Number Work Group developed the July 2004 version.
    - An American Society of Civil Engineers task group drafted revisions to the initial abstraction ratio and the curve number method; NRCS chose not to implement them.
- 630.63 References

## Subpart H Estimation of Direct Runoff from Storm Rainfall
- 630.110 Introduction
    - The method is also known as the Runoff Curve Number Method. It grew out of field investigations and early work (Mockus 1949, Sherman 1942, Andrews 1954, Ogrosky 1956), and since most NRCS work is with small, ungauged, agricultural watersheds, it was built on rainfall and watershed data that are available or easy to obtain.
    - Its principal application is estimating the runoff in flood hydrographs or in relation to flood peak rates (Subpart G).
    - It describes four types of runoff: channel runoff, surface runoff or overland flow, subsurface flow and baseflow.
- 630.111 Rainfall-Runoff Relationship
    - The curve number runoff equation, with depths in inches, is
      $$Q = \frac{(P - I_a)^2}{(P - I_a) + S} \quad \text{for } P > I_a, \qquad Q = 0 \text{ for } P \le I_a$$
      where $Q$ is the depth of runoff, $P$ the rainfall, $I_a$ the initial abstraction and $S$ the potential maximum retention after runoff begins. Time and rainfall intensity are not variables in it.
    - With $I_a = 0.20S$ it becomes
      $$Q = \frac{(P - 0.20S)^2}{P + 0.80S} \quad \text{for } P > I_a$$
      This form was used to determine the curve numbers in Subpart E, so a relationship other than $I_a = 0.2S$ would need a new set of curves.
    - B. Use of S and CN: $\text{CN} = \dfrac{1000}{10 + S}$ with $S$ in inches, or $\text{CN} = \dfrac{1000}{10 + S/25.4}$ with $S$ in millimetres.
    - C. Retention Parameters
    - D. Curve Number Variability: rainfall-runoff data do not fit the curve number concept precisely, and one approach it describes treats the CN as a random variable with a lognormal distribution for $S$ (Hjelmfelt et al. 1982; Hjelmfelt 1991).
- 630.112 Applications: A. single storms, B. alternate methods of estimation for multiple complexes, C. runoff during a storm, D. applications to watersheds, E. indexes for multiple regression analyses.
- 630.113 Accuracy: the major sources of error are the determinations of rainfall and of the CN.
- 630.114 Acknowledgements: Victor Mockus prepared the original chapter 10 in 1964; it was reprinted with minor revisions in 1972, revised in 1998 by an ARS/NRCS work group led by Allen T. Hjelmfelt, published again in July 2004, and converted to Subpart H with formatting changes.

## Sources
- [Part 630 – Hydrology (USDA NRCS eDirectives)](https://directives.nrcs.usda.gov/sites/default/files2/1712930634/Part%20630%20-%20Hydrology.pdf) — the index of chapters, read 2026-12-14 (8 pages, sha256 3b8c11fc23cd9aef8534bc4d1f7b33b578418b835f2ccbac3abc55c9922a7ace): the chapter titles, the dates printed beside them and the amendment line in its footer.
- [Subpart E – Runoff Curve Numbers, amended June 2025 (USDA NRCS)](https://directives.nrcs.usda.gov/sites/default/files2/1749749646/Subpart%20E%20%E2%80%93%20Runoff%20Curve%20Numbers.pdf) — read 2026-12-14 (13 pages, sha256 348287df20e3440442dfb2630eaedae7880760bd192c316b23bc383b13089224): its sections and acknowledgements; the curve number tables were not transcribed.
- [Subpart H – Estimation of Direct Runoff from Storm Rainfall, amended August 2025 (USDA NRCS)](https://directives.nrcs.usda.gov/sites/default/files2/1754923466/Subpart%20H%20%E2%80%93%20Estimation%20of%20Direct%20Runoff%20from%20Storm%20Rainfall.pdf) — read 2026-12-14 (24 pages, sha256 55a9b2382311a6de41409f7f0b64e016cf55cadeb1a3803017d7c113a47257f7): its sections, the runoff and curve number equations and the acknowledgements.
- [Chapter 9 Hydrologic Soil-Cover Complexes, July 2004 (USDA NRCS)](https://directives.nrcs.usda.gov/sites/default/files2/1712930607/7306.pdf) — the version the index links, read 2026-12-14 (20 pages, sha256 b612b785cb038d92943805f44ce89951f25d2b42d4b738e4b03c1d80417d4b81) and compared with Subpart E.
- [Chapter 10 Estimation of Direct Runoff from Storm Rainfall, July 2004 (USDA NRCS)](https://directives.nrcs.usda.gov/sites/default/files2/1712930608/7300.pdf) — the version the index links, read 2026-12-14 (79 pages, sha256 e12fd20d3c813dc8f8150ab92a7f31c20bab8623a51818500300ffb6392fda21) and compared with Subpart H.
