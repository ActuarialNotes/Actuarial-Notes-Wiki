---
Title: "HealthyPlan.City"
Authors: "HealthyDesign.City"
Publisher: "HealthyDesign.City"
Year: "2023"
date: "2023"
Type: "Dataset"
Available from: "[healthyplan.city](https://healthyplan.city/en)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:92dce2796cf51d686280e45ada1ae784d7b0013a64e55b125ea3f38f86e20aac
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/HealthyPlan.City (HealthyDesign.City - 2023).md
---
![[HealthyPlan.City (HealthyDesign.City - 2023) - Cover.svg]]

A free web map of environmental equity in Canadian cities, from HealthyDesign.City, a university-based initiative at the University of Toronto's Dalla Lana School of Public Health funded by the Public Health Agency of Canada and, through the Canadian Urban Environmental Health Research Consortium (CANUE), by the Canadian Institutes of Health Research. It joins 2021 Census data on vulnerable populations to built-environment indicators, flood susceptibility among them, for every dissemination block, and marks the blocks where a larger share of vulnerable people meets a less beneficial environment. Its methods name data read up to January 2023.

## Methods
- Coverage: 129 cities, the municipalities of over 30,000 people, with urban boundaries from Statistics Canada's census subdivisions. Data are mapped where population density is at least 400 people per square kilometre; the area covered is home to 24,618,003 people.
- Demographic data: vulnerable populations from the 2021 Census of Canada for [[Dissemination Area|dissemination areas]], downscaled by giving every dissemination block in an area the area's percentages and applying them to the block's total population.
- Vulnerable populations: low-income individuals (under the after-tax low-income threshold), children (under 15), older adults (over 64), visible minority individuals, individuals living alone, newly-arrived immigrants (2011 to 2021), first-generation immigrants, and the low-income members of each of these groups.
- Built environment data, in four themes, each reported for the dissemination block:
    - Urban Climate: average summer land surface temperature (May to September 2019–2021, from Landsat 8); tree canopy cover (from Google, or Meta and the World Resources Institute for 15 municipalities); and flood susceptibility, from Natural Resources Canada's [[Flood Susceptibility Index (NRCan - 2022)|Flood Susceptibility Index]] at 30 m, using only the areas within 30 m of buildings and reporting the average across all buildings, from 0 (low) to 100 (most susceptible).
    - Community Amenities: transit stops within a 500 m walk; educational facilities, retail and services, and healthy food outlets within a 1 km walk, each averaged over the block's buildings.
    - Parks and Recreation: large natural areas, parks, and recreation and sports facilities within 1 km; greenspace provision, in square metres per person within a 500 m walk.
    - Air and Noise Pollution: modelled nitrogen dioxide for 2016 (Hystad et al.), and noise points such as airports, railways and major roads within 1 km.
- Building footprints are from Microsoft Bing Maps, with Statistics Canada's Open Database of Buildings where Bing has none; walking routes are from OpenStreetMap.

## Equity Priority
- Within each city, every block's share of a vulnerable population and its value for a built-environment indicator are ranked from 1 (lowest 10%) to 10 (highest 10%).
- A block is an Equity Priority where the vulnerable population rank is above 5 and the built-environment rank below 6: a greater share of vulnerable people who experience "fewer benefits or more risk from the built environment relative to the city-wide median". Darker red marks a higher priority.

## Equity by the numbers
- The share of a city's vulnerable population living in blocks ranked below 6 for the chosen indicator.
- Cities are ranked against others of similar size, in five groups: 30,000 to 50,000 people, 50,000 to 100,000, 100,000 to 200,000, 200,000 to 500,000, and over 500,000. The most equitable cities have the lowest share of vulnerable people in less beneficial areas.

## Distribution and Neighbourhoods
- Distribution plots each block, its vulnerable population share against its built-environment value.
- Neighbourhoods outlines neighbourhood boundaries where a city has them, from open data portals or municipal staff; they are not standardized. With it on, both panels are worked out by neighbourhood.

## Our Research
- HealthyDesign.City builds web tools on the health effects of Canadian communities' built environment for urban planners, public health professionals, policymakers, community organizers and the public. HealthyPlan.City is meant for public health professionals, planners and policymakers to find where environmental inequities exist and target interventions.
- Limitations and Liability: the tool is for educational and informational purposes only, and its data are provided "as is", without any warranty as to quality, accuracy, completeness or currency.

## Sources
- [HealthyPlan.City](https://healthyplan.city/en) — the map's home page, read 2026-12-14 (sha256 64216f085d74853b2b88ee6e9dadad2823348046d898a3741369e27c48a19580): the lists of cities, built-environment indicators and vulnerable populations, and the Equity Priority legend
- [Methods (HealthyPlan.City)](https://healthyplan.city/en/methods) — read 2026-12-14 (sha256 dc40fbe44c01e637532d40f4dda215183f369919f4d0b70831c091a4ae0f24ff): coverage, the data and their dates, Equity Priority, Equity by the numbers, Distribution and Neighbourhoods
- [Our Research (HealthyPlan.City)](https://healthyplan.city/en/our-research) — read 2026-12-14 (sha256 db0012d91444db7c7b9524fb6334d79921676dd251025f745f57e0c3ffecf538): who runs it, its funding, its intended users and the limitations and liability notice
