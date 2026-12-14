---
Title: "Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas"
Authors: "Michael Bourdeau-Brien, Jason Thistlethwaite, Mathieu Boudreault, Gabriel Morin, Daniel Henstra and Jacob Chenette"
Publisher: "Wiley"
Year: "2026"
date: "2026"
Type: "Paper"
Available from: "[onlinelibrary.wiley.com](https://onlinelibrary.wiley.com/doi/10.1111/risa.70305)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b7dcd46524d00a38b4dbb9988ac64da9b0d2d040893f4ac693bf76a1baa7a7d0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Papers/Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026).md
---
![[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026) - Cover.svg]]

A journal article evaluating how design elements shape the objectives of the Canadian Flood Insurance Program (CFIP). The objectives are affordability, adequate compensation and market participation, and the combinations of deductibles, limits, exclusions and subsidies were tested on a dataset of flood losses from 700,000 simulated flood events. The abstract states that the optimal design includes a progressive subsidy, premium caps, a moderate deductible, a coverage limit and exclusions for the highest risk households. Published open access in *Risk Analysis* 46(8), August 2026.

## 1 Introduction
- Flood insurance design varies because government intervention or a public–private partnership is typically required to offset insurers' exposure to [[Adverse Selection]] and concentrated loss.
- Fully risk-adjusted premiums prioritise market stability but can struggle to reach high-risk areas; "solidarity" models use flat or minimally risk-adjusted premiums supported by government subsidy.
- Deductibles, coverage limits, exclusions, subsidies and premium caps are the design elements used to balance market participation against adverse selection. They can lower the adequacy of compensation households receive, especially in high-risk areas.
- The study uses an original dataset of property-level flood losses from 700,000 simulated flood events to calculate actuarially fair premiums and adjust them for different policy objectives.

## 2 Flood Insurance in Canada
- Flood losses account for approximately 75% of the historical costs of Canada's disaster financial assistance (DFA).
- Private insurers began covering overland flooding in 2015; approximately 90% of households can now buy some form of policy, but in high-risk areas [[Flood Insurance|flood insurance]] is often unavailable, prohibitively expensive or inadequate.
- In March 2023 the Government of Canada announced a flood insurance program for homeowners in high-risk areas. The 2024 federal budget allocated $15 million to the Canada Mortgage and Housing Corporation (CMHC) to advance a subsidiary delivering a flood reinsurance program and a separate insurance subsidy for households at high risk.
- The National Task Force on Flood Insurance and Relocation set the objectives: insurance must be affordable and adequate, with enough participation to diversify the risk pool.

## 3 Data and Methods
- 3.1 Flood Risk Model
    - Hazard data from KatRisk combined with a Canadian exposure dataset built from the 2021 Census, DMTI Spatial's CanMap Address Points and Verisk Canada's Aggregate Exposure Information: 9.8 million dwellings.
    - KatRisk's model covers pluvial and fluvial flooding at 30 m resolution for the 10 provinces. Its output is each dwelling's average annual loss (AAL) and an event set of 700,000 synthetic flood events over 50,000 simulated years.
    - The event set gives a total average annual flood loss in Canada of $1.4 billion, with a 1% probability of losses exceeding $13 billion in a year.
- 3.2 Calculation of Insurance Premium
    - The insured loss is the ground-up loss after the [[Deductible|deductible]] and [[Policy Limit|policy limit]]; insured losses are aggregated by year and property into the average annual insured loss (AAIL).
    - The premium adds charges for sales (commissions), insurer administrative costs, reinsurance, profit margins and coverage for additional living expenses. In the paper's words: "To account for these additional charges, the authors added 80% of the AAIL on the basis of findings from previous studies (e.g., Davis et al. 2018)."

## 4 Insurance Design Analysis
- 4.1 Baseline Scenario Using a Risk-Based Premium
    - Table 1: households at low or very-low risk are 90% of the 9.8 million homeowners and about 21% of flood losses; the 5% at high or very-high risk account for more than 70%; the top 1% of the AAL distribution comprises more than 40%.
    - The baseline premium has no deductible, no limit, full participation and no subsidy. A flat premium would cost every property owner about $260, more than the actuarially fair premium for 90% of homeowners.
- 4.2 Affordability
    - Measured as the ratio of premium to after-tax household income, with household income estimated from the 2021 Census median after-tax income of each dissemination area.
    - Table 2's five categories of the premium-to-income ratio: very reasonable (up to 0.5%), reasonable (0.5% to 1.0%), neutral (printed "1.05–1.8%"), expensive (1.8% to 3.0%) and very expensive (3.0% and above).
    - "Premiums above 1.8% of after-tax income were deemed unaffordable. This threshold is based on the United Kingdom's Flood Re where the 1.8% median income to premium ratio is used to determine the maximum premium (Supplementary Material from Hudson et al. 2019)."
    - In the base case, flood insurance is affordable for over 95% of households and unaffordable for 3.2%; the mean premium-to-income ratio for high and very-high risk properties is 5.4%.
    - Two subsidy schemes: a progressive subsidy reimbursing 25%, 50%, 75% and 90% of the premium falling between 1.5% and 2%, 2% and 2.5%, 2.5% and 3%, and above 3% of after-tax income (Table 3); and a premium cap at 3% of the median national after-tax household income ($73,000), or $2,190. Each costs government over $1 billion a year under the baseline.
- 4.3 Compensation Adequacy
    - Two criteria: residual risk (the share of flood losses left uninsured nationally) and the mean proportion of uninsured loss in high-risk areas.
    - Table 5 tests deductibles of $1,000 to $25,000 with and without a $300,000 limit. More than a third of flood losses become uninsured with a $25,000 deductible, and 45.4% when the $300,000 limit is added.
- 4.4 Participation
    - Three take-up scenarios against full participation: an 80% random take-up, the exclusion of very-high-risk areas (the top 1% of the AAL distribution), and households not buying when the premium is very expensive (Table 6).

## 5 Insurance Design and Public Policy Objectives
- Nine deductible and limit mixes, four participation schemes and the subsidy schemes give 108 scenarios (all listed in Appendix B); Table 7 shows nine of them.
- Deductibles, limits and exclusions improve affordability but reduce compensation adequacy and participation; subsidies moderate these effects.
- Scenario 9 ($10,000 deductible, $300,000 limit, progressive subsidy, very expensive premiums excluded) reaches 88.5% take-up in high-risk areas at a public cost of $402.9 million.
- Scenario 10 (Table 8) raises the progressive subsidy to 60%, 70%, 80% and 90%, adds the premium cap, limits subsidies to $10,000 per household and excludes premium-to-income ratios above 3.5% (13,600 households). It gives residual risk of 37.3%, mean uninsured loss in high-risk areas of 27.6% and take-up of 97.2%, at a public cost of $733.6 million.

## 6 Conclusion
- To maximise the public benefits of flood insurance in Canada, the authors recommend a progressive subsidy with premium caps, a moderate deductible and a coverage limit, and a market exclusion for the highest risk households (13,600).
- Limits named: flood modelling in Canada is in a nascent phase; the affordability, compensation and participation metrics rest on assumptions, among them whether a 1.8% threshold on disposable income is more appropriate than one on total income; design elements were grouped into scenarios rather than tested one by one; and the effect on risk reduction was not explored.

## Appendix A. Disaggregation Algorithm
- KatRisk's event set was aggregated by dissemination block; the algorithm spreads each simulated loss over the block's properties in proportion to their AAL, capped at each home's reconstruction cost, in rounds until the whole loss is assigned (worked example in Table A1.1).
- Validated against KatRisk's AAL per homeowner: a correlation of 99.93%, and a Canada-wide total AAL of $1.413 billion against KatRisk's $1.418 billion.

## Appendix B. Complete List of Simulated Flood Insurance Designs With Associated Performance Criteria
- The 108 scenarios with each one's affordability, coverage, participation and cost of public assistance.

## Sources
- [Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Risk Analysis 46(8), 2026, doi:10.1111/risa.70305)](https://onlinelibrary.wiley.com/doi/10.1111/risa.70305) — the article, open access under the Creative Commons Attribution 4.0 licence; its authors are at Université Laval, the University of Waterloo and the Université du Québec à Montréal. Wiley's own PDF refused an automated download (HTTP 403), so the text was read from the open access copy deposited in Europe PMC (PMC13459749), fetched as full-text XML from the Europe PMC REST API on 2026-12-14 (sha256 e9e22da77e8049a9c456f55091f4a61d90c6270d38c2e2a9585906696ea19856): the abstract, the text of Sections 1 to 6 and Appendix A, and the text of Tables 1 to 8, A1.1 and part of Appendix B's table; Figures 1 to 3 and A1.1 are images and were not read beyond their captions and the text around them
- [Crossref record for doi:10.1111/risa.70305](https://api.crossref.org/works/10.1111/risa.70305), read 2026-12-14 — the title, the six authors and their affiliations, volume 46, issue 8, the dates (August 2026; online August 11, 2026), the CC BY 4.0 licence and the funding (NSERC's Alliance program, with contributions from Public Safety Canada and the Insurance Bureau of Canada, as the article's acknowledgments say)
