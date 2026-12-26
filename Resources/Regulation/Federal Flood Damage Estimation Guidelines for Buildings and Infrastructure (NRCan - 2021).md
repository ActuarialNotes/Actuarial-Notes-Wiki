---
Title: "Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure"
Authors: "Natural Resources Canada and Public Safety Canada"
Publisher: "Natural Resources Canada"
Year: "2021"
date: "2021"
Type: "Guideline"
Code: "General Information Product 124e"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:33593c55bc82fc4b02e805ba8b6ee7545f0127ee43e6bd488a03ed212410ac0f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Regulation/Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure (NRCan - 2021).md
---
![[Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure (NRCan - 2021) - Cover.svg]]

Federal guidance on estimating flood damage to buildings and infrastructure, and on developing and using flood stage-damage functions. Version 1.0 (2021) is the eighth document of the Federal Flood Mapping Guidelines Series, published by Natural Resources Canada with Public Safety Canada as General Information Product 124e. It summarises the practices qualified professionals in Canadian jurisdictions use and recommends practices for estimating flood damage, primarily from riverine flooding, for engineers, scientists, insurers and municipal planners. Its scope is limited to estimating damage from a flood, or before one as part of a risk assessment. It has 131 numbered pages and 23 appendices.

## Acknowledgements
- The series was developed under the Flood Mapping Committee, a partnership of Natural Resources Canada, Public Safety Canada and member federal departments and agencies, with contributions from the Technical Working Group on Flood Mapping and feedback from provincial and territorial governments.

## Notice
- A disclaimer of liability: NRCan makes no warranties about the documentation's effectiveness, accuracy or completeness and accepts no liability for losses from its use.

## Context
- Floods are commonly occurring natural hazards in Canada and account for the largest portion of disaster recovery costs on an annual basis.
- Flood mapping that delineates flood hazards, including future conditions from development or projected [[Climate Change|changes in climate]], is described as the first step to increasing community resilience to flooding.

## Flood Mapping Framework
- Figure 1 links each component of the flood mitigation process, from flood hazard identification to implementation of mitigation, to the series document that covers it.

## Federal Flood Mapping Guidelines Series
- Lists the series' documents: Federal Flood Mapping Framework; Flood Hazard Identification and Priority Setting; Federal Airborne LiDAR Data Acquisition Guideline; Case Studies on Climate Change in Floodplain Mapping; Federal Hydrologic and Hydraulic Procedures for Flood Hazard Delineation; Federal Geomatics Guidelines for Flood Mapping; Flood Risk Assessment Procedures; Federal Land Use Guide for Flood Risk Areas; and Bibliography of Best Practices and References for Flood Mitigation.

## Guideline Summaries
- One paragraph per series document. This document's summary: guidance on how to evaluate potential economic losses, with a focus on buildings and infrastructure, incurred as a result of flooding.

## List of Abbreviations and Acronyms

## 1.0 Introduction and Purpose
- The guidelines establish a standardized approach for estimating damages to buildings and other infrastructure from flooding and for developing flood stage-damage functions, incorporating international and national best practices.
- Four objectives: describe the range of flooding hazards and the factors affecting flood damage; describe methods for estimating flood damage, primarily riverine; give guidance on developing and using stage-damage curves, with their use, accuracy and limitations; and give guidance on future adjustments and regional indexing of stage-damage curves.

## 2.0 Note on Terminology
- Flooding, flood mapping, hazard and risk are defined as in the Emergency Management Framework for Canada and the National Disaster Mitigation Program; four map types are defined (inundation, flood hazard, flood risk and flood awareness maps).
- Contents damage is damage to moveable contents within a structure; structure damage is damage to a building and the components not taken when an individual moves (furnace, hot-water heater, wall-to-wall carpeting).
- Design flood: in Canada the 0.01 AEP flood is the minimum design flood for delineating flood hazard areas; many jurisdictions use higher magnitude floods such as the 0.005 AEP flood.
- First floor height is the height of the first floor above grade; grade is the highest elevation of the property, established from a LiDAR-derived DEM, ground surveys or detailed topographic maps (Figure 6).
- Direct damages occur immediately and are directly attributable to inundation; indirect damages result from direct impacts and are harder to quantify; intangible damages (emotional stress, illness, loss of life) are hard to assess monetarily; tangible damages can be given a dollar value.
- Stage-damage and depth-damage are interchangeable terms for a one-dimensional relationship between the depth of water above or below the first floor of a building and the damage attributable to that level of water. They typically represent the average damage of a group of buildings with similar properties in a community.
- Empirical curves rely on damage data from past events; synthetic curves are built from a conceptual approach and expert knowledge of the damage to specific building components.
- Absolute curves give loss in currency; relative curves give loss as a percentage of the property's estimated replacement value. Most Canadian stage-damage curves use absolute values, while the relative approach is most common in the U.S.
- Figure 7 shows example residential and commercial stage-damage curves for contents (IBI Group, 2015).

## 3.0 General Practices
- Table 1 recommends seven general practices: simulate flood scenarios and depths; assemble with the local community an inventory of features that could be affected (buildings, infrastructure, population); identify existing local stage-damage functions, develop functions if resources permit, or identify regionally similar functions; check and review the selected or developed functions and apply future adjustments or regional indexing; choose software to suit the project; plan the communication of results; and complete a project report.
- The report covers the study's objective, limitations, data sources, methodology, assumptions, results, evaluation of methods and models, and technical review findings.

## 4.0 Range of Flood Hazards and Factors Affecting Damage
- 4.1 Types of Flooding
    - Table 2 describes coastal and storm surge, flash, groundwater, ice jam, large lake, pluvial, riverine (fluvial), seiche, tsunami and urban flooding.
    - 4.1.1 Fluvial Flooding: inundation characteristics that influence damage are area, depth, duration, velocity, rise rate, time of occurrence, contamination and salt or fresh water. Typical stage-damage curves may be used, but flash-flood fluvial events need specialized curves.
    - 4.1.2 Pluvial Flooding: typically treated the same as fluvial flooding for estimating damages.
    - 4.1.3 Groundwater Flooding: a high water table may affect basements and underground parking. Typical stage-damage curves for basements and sub-surface infrastructure may be used for groundwater and pluvial flooding. Basements below the floodwater elevation will suffer damage, so an adjacent-to area is delineated at two dwelling units or +75 m from the design flood line.
    - 4.1.4 Coastal Flooding, Large Lake Flooding and Storm Surge: standard stage-damage curves do not consider velocity, so high velocity flows and waves need special consideration.
    - 4.1.5 Flash-floods: high-velocity flows from dam or dike failures can cause structural failure when velocity and depth combine to exceed the strength of structural elements or foundations.
- 4.2 Damage Influencing Characteristics
    - Factors that may increase damage and may not be accounted for in damage estimation software.
    - 4.2.1 Effects of Climate Change: quotes projected sea-level rise and the evidence on extreme precipitation and earlier snowmelt peaks in Canada.
    - 4.2.2 Velocity: an overbank velocity of 3 m/s over a 1 m depth can overcome the design capacity of a typical residential wall; a low chance of building collapse is generally assumed below 0.6 m/s.
    - 4.2.3 Ice: frequent floods generally produce minimal ice damage; for less frequent floods the incremental damage from ice contact on structures beside the river would be minimal.
    - 4.2.4 Duration: the UK distinguishes short (<12 hrs) and long (>12 hrs) flooding and FEMA defines long-duration flooding as at least 72 hours; both have separate residential curves for short and long events. Materials not removed or dried within 24 to 48 hours raise the likelihood of mold.
    - 4.2.5 Sediment and Debris: sediment removal from buildings belongs in structural damage estimates; from roads, in indirect damages to highways and infrastructure.
    - 4.2.6 Contaminants
    - 4.2.7 Salt-/Freshwater: separate stage-damage curves that consider saltwater should be developed.
- 4.3 Damage Reduction Strategies
    - 4.3.1 Flood Warning Systems: with enough warning and public awareness, owner-initiated actions can substantially reduce total damages (Appendix 4).
    - 4.3.2 Municipal Bylaws

## 5.0 Types of Flood Damage
- Damage is tangible or intangible; tangible damage is direct or indirect (Figure 8). The document focuses on tangible damage and includes some methods for indirect tangible damage. Indirect damages are often estimated as a percentage of direct damages.
- Damages may be assessed on a financial impact approach (individual losses) or an economic one (losses summed for a region). Actual damages are often less than potential damages because of warning.
- 5.1 Tangible Direct Damage
    - Applying stage-damage curves is the most common and internationally accepted method for estimating tangible direct damage at urban scales; the curves relate flood depth to absolute or relative loss of a building's structure and contents.
    - Probabilistic stage-damage functions express the probability of damage exceeding thresholds at various flood levels.
    - Damage-frequency relationships can be built from damage observed after past floods, but they lose validity as land use changes.
    - A synthetic damage-frequency curve, built by determining flood elevations for given frequencies and deducing the damage each would cause, is considered the best approach for estimates on current economic factors and has been proposed for use across Canada for riverine flooding. Average annual damages can be estimated from it.
    - 5.1.1 Riverine Setting: Flood Damage Estimation Procedure
        - A four-part procedure: hydrologic analysis, hydraulic analysis, stage-damage calculations and total damage calculations (Figure 9).
        - The level of inundation at each property depends on its grade, the flood elevation and the floor heights above grade. Floor heights come from building approval records, field survey or street-level video or photography.
        - Stage-damage relationships applied to the depth at each property give the direct content and structural damage. Total damage for each return period is direct plus indirect, plotted against return period or probability, and expressed as the expected value of annual damages.
        - Repeating the assessment with each mitigation measure gives the reduction in annual damages, to compare with the measure's annualized cost.
        - Damage to other infrastructure (roads, parks, water and sewer systems, communications, power, food systems) generally ranges between 10% and 25% of direct damages to residential, commercial and industrial structures, and can be interpolated for other return periods by inundated area.
- 5.2 Intangible and Indirect Damage
    - It is not feasible to reach the total cost of a flood by summing estimates for every component; there is very limited data and no consensus on methods for indirect and intangible damages.
    - 5.2.1 Intangible Damages: for public health and quality of life an average willingness-to-pay value of $1,000 CAD per household per year is recommended, adjusted by community risk to low ($700), average ($1,000) or high ($1,300). Environmental damage can be represented by fish habitat offsetting costs.
    - 5.2.2 Indirect Damages: indirect damages can range from 10% to 45% of direct damages by land use but are commonly calculated as 20%, as in the Canada-Saskatchewan Flood Damage Reduction Program. The U.S. Soil Conservation Service ranges: agricultural 5% to 10%, residential 10% to 15%, commercial/industrial 15% to 20%, highways, bridges and railroads 15% to 25%, utilities 15% to 20%.
    - Business disruption and residential displacement can instead be estimated with synthetic stage-damage curves (Appendix 6). Traffic disruption is generally not warranted in detail (Appendix 7).
    - Waste disposal damages equate to approximately 1.7% of estimated direct building and content damages. Flood fighting and emergency response costs are best taken from municipal records of past events.

## 6.0 Tools for Estimating Damage
- European models other than the UK's are mostly area-based; North American models are mostly object-based, calculating damage building by building.
- 6.1 Large-Scale Analysis
    - All the tools rely on stage-damage curves. Table 3 contrasts the Acres (1968) approach used in Canada with the U.S. Flood Insurance Administration approach: Acres uses Canadian data, evaluates contents through survey and structure by detailed estimation by category, relates contents to income grouping and considers basement damage; the FIA approach expresses contents and structure as a percentage of the structure's appraised value and does not adequately consider basement damage.
    - Because Hazus-MH would need major modifications for Canada, CanFlood, Alberta's Provincial Flood Damage Assessment Tool (PFDAT) and Ontario's FLDDAM are recommended for Canadian studies.
    - A curve represents an average structure of its category, so a single building's estimate is uncertain, and more so at greater depths: Ontario curves from 76 one-storey residences with basements varied by about $10,000 at 0 m and about $25,000 at 2.4 m.
- 6.2 Individual Building Analysis
    - Individual building results must be used with caution, especially with curves from other regions. Xactimate is used by many Canadian insurers, restoration contractors and adjusters.
- 6.3 Database Issues and Considerations
    - Assessed values include land and improvements, so standard Content to Structural Value Ratios (CSVR) would overstate content value.

## 7.0 Stage-Damage Curves
- Direct damage should be estimated separately for residential and non-residential structures, and structural damage separately from content damage. Contents and structure data should come from a representative sample of typical units in the flood hazard area.
- Baseline estimates should reflect total potential damage and ignore existing mitigation, so that proposed mitigation can be assessed against the baseline.
- The City of Calgary curves from IBI Group and Golder Associates (2015) are referenced in Appendices 12 and 13, with the content item and price list in Appendix 14.
- 7.1 Residential Stage-Damage Curves
    - Damage varies with occupancy class, construction materials and quality, and contents, so a classification scheme is needed with curves for each category (Appendix 15). Exterior materials are generally not considered.
    - 7.1.1 Development of Content Damage Curves
        - Region-specific content curves are recommended, developed separately for each storey (basement and main level) and each residential category, in dollars per square metre of floor area ($/m2), averaged at each depth above floor level.
        - Where large high-value homes are less than 1% of the inventory, their content curves may be estimated at a premium of 1.44 over the next highest class.
        - Garden tools, garden furniture and garage contents are inventoried; landscaping and yard clean-up are covered in Appendix 16.
    - 7.1.2 Development of Structural Damage Curves
        - Structural characteristics come from field inspection and the local building industry; floor areas from municipal assessment data.
        - Curves reflect current local material and labour costs of cleaning, repair and restoration, including water and sediment removal, disposal, drying, sanitization and final testing. Removing virtually all finish materials on floor levels with substantial flooding by Category 3 water is now a recommended practice.
        - No depreciation need be applied to the replacement and restoration values.
        - Damage should be estimated for each 300 mm of flooding for each residential class, floor level and structural type. Garages are included for all classes except mobile homes and apartments; apartment parkades are calculated separately.
- 7.2 Non-Residential Stage-Damage Curves
    - Content and structural damage are calculated separately, with similar commercial activities grouped together (Appendix 17).
    - 7.2.1 Content Damage Curves: based on the non-salvageable portion of inventory, at replacement (wholesale) value.
    - 7.2.2 Structural Damage Curves: developed from first principles on a six-fold classification (office/retail, industrial/warehouse, hotel/motel, institutional, office towers, multi-level parkades). Non-residential buildings are rehabilitated in steps rather than wholesale at low flood levels. Multi-level below-grade parkades: a value of $215/m2 is suggested (Appendix 18).
    - 7.2.3 Industrial Damages: a field survey is recommended; failing that, Alberta's 2015 commercial/industrial/institutional depth-damage relationships (Appendix 13), indexed for inflation and regional costs.
    - 7.2.4 Agricultural Damages: depend mainly on timing and duration rather than depth; data needs per crop are listed (Appendix 19).
    - 7.2.5 Unique Structures/Uses: hospitals, arenas, campgrounds and golf courses are estimated from first principles (Appendix 20).
- 7.3 Limitations in Stage-Damage Curves
    - A curve gives a single dollar value for a given water depth and typically excludes velocity, debris and contaminants (Appendix 21).
    - 7.3.1 Damage due to Velocity
        - Depth is measured from the bottom of the lowest floor's floor beam in coastal and lake flooding, and from the top of the lowest floor's finished flooring in riverine flooding.
        - For total destruction, the structural and content damages from inundation alone for the basement and first floor are multiplied by 2.86; alternatively, the structure's [[Replacement Cost|replacement cost]] from its assessed value less land is added to the insured value of contents.

## 8.0 Future Adjustments and Regional Indexing
- 8.1 Updating to Current Year Dollars
    - Curves should be updated for [[Inflation|inflation]]: Current Damages = Base Year Damages × (Current Year Index / Base Year Index).
    - 8.1.1 Available Measures of Price and Spending Change: the consumer price index, construction price indexes and the Survey of Household Spending (Appendix 22).
    - 8.1.2 Updating Residential Content Damages: the all-items CPI introduces error; the Survey of Household Spending is a better measure of household content value over time.
    - 8.1.3 Updating Non-Residential Content Damages: use the CPI's "Goods" special aggregate.
    - 8.1.4 Updating Structural Damages: use the Statistics Canada construction price index for the building type (house, apartment, non-residential).
    - 8.1.5 Updating Damages Summary: Table 4 gives residential contents by the Survey of Household Spending weighted 59% household furnishings and equipment, 21% clothing and accessories and 20% recreation; non-residential contents by the CPI Goods special aggregate; house structures by the New Housing Price Index; apartments and non-residential structures by their building construction price indexes.
- 8.2 Regional Adjustments
    - 8.2.1 Adjusting Content Damages: spatial price surveys or Statistics Canada's inter-city price indexes.
    - 8.2.2 Adjusting Structural Damages: construction cost guides such as Altus Group's Canadian Cost Guide; the multiplier is the study area's average cost divided by the cost where the curve was developed.

## 9.0 Case Studies
- Links to flood damage assessment studies for Canmore, Okotoks, Whitecourt and Calgary in Alberta, Vancouver's coastal flood risk assessment, a Manitoba quantitative flood risk tool, Squamish's river flood risk mitigation options and the Lower Mainland regional assessment of flood vulnerability.

## 10.0 References

## Appendix 1 – Breakdown of Flood Damage Calculation Steps
- Step 1, flood hazard mapping for multiple return periods, gives extent, depth and velocity for each pixel.
- Step 2, identify affected properties: building attributes include occupancy type, age, height of first floor, number of storeys and presence or absence of a basement. Properties in adjacent-to areas are included because basements can be damaged by sewer backup or ground seepage outside the flood hazard area.
- Step 3, compute direct damage for each return period: Damage Curve Height = Flood Elevation − (Main Floor Height Above Grade + Grade Elevation); main floor damage is the dollar value on the curve at that height; total damage = basement damage + main floor damage. Estimated Annual Damages (EAD) are extrapolated from damage versus probability.
- Step 4, evaluate indirect damage, commonly a percentage of direct damage, generally 20% to 40%.
- Step 5, total damages = direct damages + indirect damages.
- Defines design flood levels, encroachment conditions, flood fringe, floodway and flood levels (Figures A-1 to A-3).

## Appendix 2 – Causes of Coastal Flooding
- Storm surges, wave action, high tides, nor'easters and tsunamis.

## Appendix 3 - Velocity Stage-Damage Curves for Buildings
- Tables C-1 to C-3, adapted from FEMA (2006), give the collapse potential of wood, masonry and concrete, and steel buildings by number of storeys from depth and velocity thresholds; no collapse below 0.6 m/s at any depth, and none for buildings of 4 or more storeys.
- Table C-4 gives the collapse velocity of manufactured and mobile homes by flood depth relative to the top of the finished floor.

## Appendix 4 – Damage Reductions Resulting from Contingency Measures
- European reviews found up to 36.68% of direct tangible damage avoidable through consecutive warning actions (Table B-1).
- Table B-3, from Paragon Engineering (1985), gives damage reductions from flood warnings at 2.4 m for Ontario homes, from 2.5% for a one-storey home without a basement to 23.0% for townhouses.

## Appendix 5 – Willingness-to-Pay Studies
- Two UK studies: about £200 per household per year (approximately $615 CAD in 2015 dollars) and £653 (approximately $1,300).

## Appendix 6– Business Disruption and Residential Displacement Estimation Methods
- Business disruption is modelled as lost productivity per square metre per day over the interruption, with sample depth-damage worksheets by business class.
- Residential displacement costs per household and estimated displacement periods by unit type and depth (Table F-4).

## Appendix 7 – Costs Associated with Traffic Delays

## Appendix 8 – Flood Damage Assessment Tools
- Canadian and international models, including Xactimate, FDDBMS, PFDAT, FLDAM, Hazus Canada, SOFDA, Hazus-MH and HEC-FDA.

## Appendix 9 – Summary of Database Issues and Considerations

## Appendix 10 – Data Capture Forms – Residential
- Survey methods and forms for building structure, non-structural components and contents (with each item's critical height), and a post-flood rapid damage assessment form. A content item is assumed destroyed once the flood depth exceeds its significant level.

## Appendix 11 – Data Capture Forms – Non- Residential
- A commercial questionnaire, including a depth/damage table for contents by level at depths from 0.15 m to 3.0 m.

## Appendix 12 – Stage Damage Curves and Values - Residential
- Names the sources of the residential curves rather than printing them: the Alberta Provincial Flood Damage Assessment Study (IBI Group and Golder Associates, 2015), with curves for the Calgary region and recommended provincial adjustment indexes; and Ontario's 34 synthetic curves from seven southern Ontario communities (Paragon Engineering Limited, Environment Canada and Ontario Ministry of Natural Resources, 1985).

## Appendix 13 – Stage Damage Curves and Values - Non-Residential
- Table P-1 gives non-residential structure damage per square metre by relative depth for office/retail, industrial/warehouse, hotel/motel, high rise and institution (City of Calgary, 2014); underground parking is $215/m2.
- Table P-2 gives non-residential contents damage by relative depth for 21 classes.

## Appendix 14 – Sample Content and Prices
- Table J-2 lists low, medium and high prices of household content items, from 4,000 individual item prices (Table J-3).

## Appendix 15 – Review of Building Classification Schemes and Photographic Examples of Building Classes
- The Acres (1968), Fort McMurray (1982) and Paragon (1985) residential schemes. Paragon's seven groups: one storey with basement, one storey no basement, two storeys with basement, two storeys no basement, split-level, townhouse and mobile home.
- The Alberta 2015 scheme (Table F-4): classes AA, A, B and C by floor area and quality, D mobile homes, MA high-rise and MW low-rise apartments; Hazus Canada's residential classes; and the linkage between them.
- Commercial classes linked to Hazus codes (Table F-7) and agricultural classes (Table F-8).

## Appendix 16 – Residential Property External Damages
- Nominal landscaping and yard clean-up values of $2,500, $5,000, $7,500 and $15,000 for classes C, B, A and AA, and $15,000 per building for MA and MW.

## Appendix 17 – Summary of Non- Residential Classes and Salvage of Contents

## Appendix 18 – Damages Suffered by Multi-Level Below-Grade Parkades
- Three Calgary parkades flooded in 2013, the basis for the parkade damage function.

## Appendix 19 – Estimating Damages to Crops, Livestock, and Barns and Outbuildings

## Appendix 20 – Case Study, Damages to Unique Strutures: Stampede Park

## Appendix 21 – Uncertainty Associated with Structural Classification Schemes and Stage-Damage Curve Development

## Appendix 22 – Available Measures of Price and Spending Change

## Appendix 23 – Method for Updating Residential Content Damages Currency
- Worked Alberta examples of a CPI sub-category index (1994 to 2013) and a Survey of Household Spending index, by which 2015 content values are 172% of 1997 values.

## Sources
- [Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure, Version 1.0 (NRCan, 2021)](https://publications.gc.ca/collections/collection_2021/rncan-nrcan/M45-124-2021-eng.pdf) — the document's official copy (catalogue M45-124/2021E); the Government of Canada Publications site served its archived-content notice to the extractor rather than the PDF
- [NRCan Open S&T Repository copy (doi:10.4095/327001)](https://ostrnrcan-dostrncan.canada.ca/handle/1845/138167) — the copy read, 2026-12-14, through the repository's download (sha256 0a849f894881109c7b4dce830a03bd774fa4a42501d1ca198f33d4214479db99, 132 PDF pages): title page, table of contents, the text of sections 1.0 to 9.0 and every appendix; figures were not read beyond their captions and the text around them
