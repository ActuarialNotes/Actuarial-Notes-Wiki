---
Title: "2021 Ontario Marginalization Index"
Authors: "Flora I. Matheson, Gary Moloney and Trevor van Ingen"
Publisher: "St. Michael's Hospital and Public Health Ontario"
Year: "2023"
date: "2023"
Type: "Dataset"
Code: "ON-Marg"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:50d5c2c34d8f1b9fd080b78de1b02f6dc796c150aa553b2dec16279fbf473413
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Data/Ontario Marginalization Index (Public Health Ontario - 2023).md
---
![[Ontario Marginalization Index (Public Health Ontario - 2023) - Cover.svg]]

An area-based index of marginalization in Ontario, built from the 2021 Canadian census and published in 2023 with a user guide. The Ontario Marginalization Index (ON-Marg) scores each dissemination area, and larger geographies built from them, on four dimensions: households and dwellings, material resources, age and labour force, and racialized and newcomer populations. Each dimension is given as a factor score and as a quintile. The 2021 version was made jointly by the MAP Centre for Urban Health Solutions at St. Michael's Hospital (Unity Health Toronto) and Public Health Ontario, which renamed the dimensions for this edition.

## Background
- The user guide describes ON-Marg as an area-based index that seeks to show differences in marginalization between geographic areas, and to understand inequalities in measures of health and social well-being between population groups or between geographical areas (p. 1).
- ON-Marg is an Ontario-specific version of the Canadian Marginalization Index (CAN-Marg), first developed for the census years 2001 and 2006. The 2011, 2016 and 2021 iterations use Ontario-specific data rather than data derived directly from CAN-Marg (p. 1).
- The index was developed from a theoretical framework based on earlier work on deprivation and marginalization, then derived empirically with principal component factor analysis. The guide says it has been shown to be stable across time periods and across different geographic areas, and associated with health outcomes including hypertension, depression, youth smoking, alcohol consumption, injuries, body mass index and infant birthweight (p. 1).
- The 2021 edition uses the same dimensions as the earlier versions, with updated names (p. 1):
    - households and dwellings (previously *residential instability*)
    - material resources (previously *material deprivation*)
    - age and labour force (previously *dependency*)
    - racialized and newcomer populations (previously *ethnic concentration*)

## ON-Marg can be used for
- Planning and needs assessment, for example finding where hospitalization rates for a disease such as diabetes are high and more services might be needed (p. 2).
- Resource allocation, for example in funding formulae for primary health care services (p. 2).
- Monitoring of inequities, by following changes in areas over time (p. 2).
- Research on the relationship between marginalization and health outcomes; the guide notes that greater marginalization is associated with higher mortality rates and higher rates of many diseases (p. 2).

## Historical versions of ON-Marg
- The 2001 and 2006 versions were derived from CAN-Marg using data from both the short- and long-form census (p. 2).
- In 2011 the mandatory long-form census was replaced by the voluntary National Household Survey (NHS). Because NHS-based indicators could suffer from non-response bias, the 2011 version does not use NHS data and replaces the long-form indicators with alternative data sources, set out in the *2011 Ontario Marginalization Index: Technical Document* (p. 2).
- The long-form census was reinstated in 2016. The 2016 and 2021 versions use Ontario data from both census forms and are based on the original 18 census indicators and the methodology of the 2001 and 2006 versions (p. 2).
- Public Health Ontario's page lists data for 2001, 2006, 2011, 2016 and 2021, which it describes as making it possible to track changes over a 20-year period.

## Technical details
- Methods (p. 3)
    - CAN-Marg began with a literature review of social marginalization that identified 42 variables in the 2001 Canadian Census of Population (listed in the guide's appendix). A [[Principal Components Analysis|principal component factor analysis]] reduced them iteratively to 18, giving four factors with eigenvalues greater than one.
    - The 2001 index was built from 49,153 Canadian dissemination areas (DAs) and 4,757 census tracts (CTs); the 2006 replication used 52,973 DAs and 5,017 CTs. The 2001 and 2006 versions of ON-Marg are the Ontario results of that process.
    - The 2016 and 2021 iterations use variables the same as or similar to the original 18, derived from 20,160 Ontario DAs in the 2016 census and 20,468 in the 2021 census.
    - Where Statistics Canada suppressed DA data for confidentiality or data quality, the indicator was taken from a higher-level geography: the census tract where available, otherwise the census subdivision or aggregate dissemination area, whichever had the smaller population.
    - Factor loadings were used to compute a separate index for each of the four dimensions, each an asymmetrically standardized scale. The dimensions are linear combinations of the 18 input variables that independently explain the greatest possible variance in the data; the guide notes that the inputs were chosen for their conceptual link to marginalization, while the dimensions are the statistical result of a data-driven process.
- Dimension names (pp. 3–4)
    - When CAN-Marg was created, a community advisory panel interpreted the variables loading on each factor and named the dimensions. Those names emphasized deficits (such as "deprivation"), which the guide says may risk stigmatizing marginalized communities.
    - For 2021 the authors consulted community partners and renamed the dimensions to avoid deficit-based language and to reflect more closely the census measures in each.
- Geographies (p. 4)
    - The ON-Marg files have tabs for dissemination areas, census tracts, aggregate dissemination areas (2016 and 2021 only), census divisions, census subdivisions, census consolidated subdivisions, census metropolitan areas, Local Health Integration Networks (LHINs), LHIN sub-regions, public health units, and consolidated municipal service manager areas (2001 and 2006 only).
    - Values for the larger geographies were derived from the DA factor scores.
    - Quintiles are not given for LHINs, public health units, census divisions and census metropolitan areas, because there are too few units to make meaningful quintiles.
    - A dissemination area is a small, relatively stable unit of one or more adjacent dissemination blocks, with an average population of 400 to 700, and the smallest standard area for which all census data are released. A census tract is a small, relatively stable unit of under 10,000 people, found in census metropolitan areas and in census agglomerations with an urban core of 50,000 or more.
- Limitations (p. 5)
    - Missing data: factor scores and quintiles cannot be made for DAs where data are suppressed and also unavailable at other geographic scales for imputation (low income, for example).
    - Indigenous reserves and settlements: before 2021 the low-income variables were not available for reserves and settlements, so no scores were produced there. The 2021 version uses the Low-Income Measure (LIM), which Statistics Canada made available for reserves and settlements for the first time, but DAs on reserves and settlements are left out of the 2021 version to be consistent with earlier versions and respectful of Indigenous data sovereignty.
    - Time period of data: users should match the census year to their outcome data, for example the 2011 index for outcomes collected in 2010 or 2012, and the 2006 index for 2005 or 2007.
    - Coverage of census: some populations, such as Indigenous people living off reserves, may be undercounted, and ON-Marg may be less sensitive for them. Institutionalized populations, such as people in nursing homes or penitentiaries, are not counted in the long-form census and so are not in the index.

## Dimensions
- The original factor analysis of 42 indicators from the 2001 census selected 18 indicators grouped across four dimensions. The guide says the dimensions have stayed fairly consistent across the 2001, 2006, 2011, 2016 and 2021 versions, though some indicator definitions changed and 2011 used alternative data sources (p. 6).
- Households and dwellings: relates to family and neighbourhood stability and cohesiveness, measuring the types and density of residential accommodation and some characteristics of family structure (p. 6). Table 1 (p. 7):
    - Proportion of the population living alone
    - Proportion of the population who are not youth (age 5–15)
    - Average number of persons per dwelling (reverse coded in the factor analysis: areas scoring high have a lower average number of persons per dwelling)
    - Proportion of dwellings that are apartment buildings (in buildings of five or more storeys, or of fewer than five storeys)
    - Proportion of the population who are single/divorced/widowed
    - Proportion of dwellings that are not owned
    - Proportion of the population who moved during the past 5 years
- Material resources: closely connected to poverty, the inability of individuals and communities to access and attain basic material needs for housing, food, clothing and education (p. 7). Table 2 (p. 8):
    - Proportion of the population aged 25 to 64 without a high-school diploma (the 2001 version uses the population aged 20+ without a certificate, diploma or degree; not in the 2011 version)
    - Proportion of families who are lone parent families
    - Proportion of total income from government transfer payments for population aged 15+ (2011 instead measures the ratio of government transfer income to employment income)
    - Proportion of the population aged 15+ who are unemployed (not in the 2011 version)
    - Proportion of the population considered low-income: below the after-tax Low-Income Cut-Off (LICO) in 2001, 2006 and 2016, and below the after-tax Low-Income Measure (LIM) in 2011 and 2021. LIM was used in 2021 because it performed better in the principal component analysis, aligning more strongly with the material resources dimension than LICO.
    - Proportion of households living in dwellings that are in need of major repair (2011 instead measures the proportion of dwellings in fair or poor condition)
- Age and labour force: relates to the impacts of disability and dependence, meaning area-level concentrations of people without income from employment, including older adults, children, adults whose work is not paid and people unable to work because of disability (p. 9). Table 3 (p. 9):
    - Proportion of the population who are aged 65 and older
    - Dependency ratio (total population 0–14 and 65+ divided by total population 15 to 64)
    - Proportion of the population not participating in labour force (aged 15+) (2011 instead measures the employment rate)
- Racialized and newcomer populations: the proportion of newcomers and/or non-white, non-Indigenous populations, relating to the impacts of racialization and xenophobia. The guide states that disparities across this measure result from interpersonal and structural racism, not from individual-level causal factors (p. 10). Table 4 (p. 10):
    - Proportion of the population who are recent immigrants (arrived in the past 5 years)
    - Proportion of the population who self-identify as a visible minority, as Statistics Canada defines it (2011 instead measures the proportion who immigrated in the previous 20 years and belong to a visible minority group)

## Using ON-Marg for analysis
- I. Exploring the relationship between outcomes and area-level marginalization (p. 11)
    - Outcomes can be individual health status, individual risk or protective factors, or rates of disease or any health-related event.
    - The steps: check the addresses in the outcome file, geocode each record to a CT or DA (often with Statistics Canada's PCCF+ SAS program), then merge the outcome data with the ON-Marg CT or DA file.
- II. Using ON-Marg as an individual-level proxy (pp. 11–12)
    - ON-Marg applies to areas, not people, but where individual socioeconomic data are unavailable, DA-level scores or quintiles can be assigned to each person by the DA they live in.
    - The guide advises using the smallest area available, the DA, because the risk of ecological fallacy grows with the size of the unit: not everyone in a marginalized area is marginalized.
- III. Mapping the index, with software such as ArcGIS or MapInfo (p. 12).
- IV. Comparing the marginalization of two or more groups, by comparing the distributions of quintiles or factor scores with a non-parametric test, since quintiles are ordinal and the principal component scores are skewed (p. 12).
- V. Comparing rates of events across the five marginalization values, with a [[Rank Correlation|rank correlation coefficient]] or a plot; rate denominators can come from the CT or DA populations (p. 12).
- How to use the dimensions (pp. 12–13)
    - The dimensions can be used separately or combined, depending on the research question.
    - Each dimension comes in two forms. Factor scores (interval scale) are standardized with a mean of zero and a [[Standard Deviation|standard deviation]] of one, lower scores meaning less marginalized. Quintiles (ordinal scale) sort the geographies into five equal groups by factor score, from 1 (least marginalized) to 5 (most marginalized); a 5 on material resources means the area is in the most marginalized 20% of areas in Ontario.
    - Quintiles were made province-wide; for one city or urban area the guide says they may be re-created from that area's factor scores.
- Summary score for the ON-Marg dimensions (p. 13)
    - First compare the correlation of each dimension with the outcome. Combine the dimensions only if all point the same way; the guide gives the example of racialized and newcomer populations being negatively associated with an outcome, which may reflect a protective factor such as the healthy immigrant effect.
    - Then sum the four quintile values and divide by 4, giving a score from 1 (low marginalization) to 5 (high).
    - Factor scores cannot be used to obtain a summary score.
- Calculating an average ON-Marg score for higher-order geographical units (pp. 14–15)
    - For a custom geography, take the population-weighted average of each factor score across its CTs or DAs: the sum of each unit's score times its population, divided by the sum of the populations. Quintiles can then be made from the weighted averages.
    - The guide cautions that weighted averages can hide variation within large areas. Its example is the East Toronto sub-region, whose weighted-average material resources quintile is 5, while Figure 1 shows pockets of low, moderate and high marginalization when DA populations are counted by quintile.

## The 2021 index workbook
- Public Health Ontario's page offers the 2021 index as one Excel workbook. Its *Variable Descriptions* sheet names the source as Statistics Canada's Census Profile, 2021 Census of Population (catalogue 98-316-X2021001, released February 8, 2023, accessed February 22, 2023), and lists the new dimension names beside the old ones.
- Each geography has its own sheet: dissemination areas, census tracts, aggregate dissemination areas, census subdivisions, census consolidated subdivisions, census divisions, census metropolitan areas, public health units, LHINs and LHIN sub-regions. Each gives the 2021 population and a principal component factor score per dimension, where higher values mean more marginalization.
- The DA sheet has 20,468 rows, matching the guide's count of Ontario DAs.
- The workbook's note says quintiles are given only for dissemination areas, census tracts, aggregate dissemination areas, census subdivisions and census consolidated subdivisions, because the other geographies have too few areas for the quintiles to be meaningful. The LHIN sub-region sheet also carries quintile columns.
- The *Disclaimers* sheet allows reproduction without permission for non-commercial purposes only, with credit to St. Michael's and to Public Health Ontario, and no changes without written permission.

## Sources
- [Ontario Marginalization Index (ON-Marg) (Public Health Ontario)](https://www.publichealthontario.ca/en/Data-and-Analysis/Health-Equity/Ontario-Marginalization-Index) — the index's page, read 2026-12-14 (sha256 f07963f8aeb4efa30337ef30fabf0dec60e573b7c24fc4376cf4a16b2afff77a, updated 28 Sep 2023): the description, the uses, the four renamed dimensions, the collaboration with the MAP Centre, and the links to the user guide, the 2021 workbook and the historical versions
- [2021 Ontario Marginalization Index: User Guide (St. Michael's Hospital and Public Health Ontario, July 2023)](https://www.publichealthontario.ca/-/media/Documents/O/2017/on-marg-userguide.pdf) — the PDF, read 2026-12-14 (sha256 e7bba0b8cdad80503665f99f9c19193aa91a0ac023650f093650f536b3a1eff4, 26 pages): title page, citation and authors (front matter pp. i–iii), data source (p. iii), contents (p. iv) and pp. 1–20 in full; the appendix of the 42 original census variables was read but is not listed here
- [2021 ON-Marg index workbook (Public Health Ontario)](https://www.publichealthontario.ca/-/media/Data-Files/index-on-marg.xlsx) — the Excel file, read 2026-12-14 (sha256 1f0d6d2964ebe8d8b00f43355854f1797898d569e2d462e7a6ea59f5fda1eade): the *2021 ON-Marg*, *Variable Descriptions* and *Disclaimers* sheets in full, and the column headings and row count of each geography's sheet
