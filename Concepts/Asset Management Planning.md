---
aliases:
  - Asset Management Plan
  - Natural Asset Management
  - Condition Assessment
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:4f6f1de18ef6d332436e4e739017e264183a08cca77d6bb796311c4b63d161df
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Asset Management Planning.md
---

**Asset Management Planning** is a municipality's planning, for each category of its infrastructure assets, of the services the assets provide, their condition and [[Replacement Cost|replacement cost]], and the lifecycle activities needed to keep their services and what those cost. In Ontario, [[O. Reg. 588-17 Asset Management Planning for Municipal Infrastructure (Ontario - 2017)|O. Reg. 588/17]] requires it.

For each asset category, a plan under section 5 of the regulation states:

1. The current levels of service and the current performance. For water, wastewater and stormwater assets, roads, and bridges and culverts, the regulation's Tables 1 to 5 set the measures.
2. A summary of the assets: their replacement cost, their average age, the condition information available and the approach to assessing condition.
3. The lifecycle activities (constructing, maintaining, renewing, operating, decommissioning) needed to keep the current levels of service for each of the next 10 years, and their costs.
4. The population and growth assumptions, and the capital and operating costs to serve growth.

Plans for core assets were due by July 1, 2022, and for all other municipal infrastructure assets by July 1, 2024. By July 1, 2025 a plan adds the proposed levels of service for the next 10 years and a financial strategy to deliver them.

> [!example]- Which of the asset summary's items could Hamilton's 2024 natural assets plan give? {Example}
> - The summary asks for the number of assets, their replacement value, their average age and their condition.
> - The plan gives the quantities: hectares, kilometres or counts of each kind of natural asset within the City.
> - It says replacement value and condition cannot yet be quantified, and that average age does not apply to natural assets.
> - So of the four items it gives only the quantities, and its roadmap sets out the work to add the rest.

## Natural assets in the plan

The regulation counts green infrastructure assets as municipal infrastructure assets: natural or human-made elements that provide ecological and hydrological functions and processes, such as natural heritage features, urban forests, stormwater management systems and green roofs. A [[Natural Asset|natural asset]] differs from a traditional asset in the plan:

- It has no end of life or replacement schedule. It is kept in perpetuity unless it dies or is irreparably damaged.
- Its service capacity can take decades to reach, and it may grow in value over time.
- It may provide services that cannot yet be quantified, and may span several jurisdictions and owners.

[[Hamilton Natural Assets Asset Management Plan (City of Hamilton - 2024)|Hamilton's natural assets plan]] leaves out the levels of service, demand management, risk management, lifecycle management and financial management sections the City's other plans carry, to be added as its roadmap progresses through 2031.

## Condition

A condition assessment says how well an asset can provide its services. For a natural asset it is done by desktop review, field observation or both. Hamilton's plan proposes the sample scale of the standard CSA W218:23, *Specification for natural asset inventories*:

1. Very Good: no signs of deterioration in ecological conditions. Service provision is high.
2. Good: some minor localized impacts, which might warn of decline. Service provision is acceptable.
3. Fair: clear signs of deterioration. Service provision is still functional but at risk of failing.
4. Poor: large portions of the system significantly deteriorated. Some services might not be functioning.
5. Very Poor: widespread advanced deterioration. The asset is unlikely to provide any functional service.

The [[Grindstone Creek Natural Assets Management Project (MNAI - 2022)|Grindstone Creek project]] rated each natural asset on nine metrics from a GIS desktop assessment and existing data, among them the hydrologic score from the Ontario Wetlands Evaluation System, adjacent land use, canopy cover and tree height. One is linear road density, the kilometres of road per square kilometre of the asset, because more roads mean more fragmentation:

- High condition: less than 1 km per km².
- Medium condition: between 1 and 2 km per km².
- Low condition: more than 2 km per km².

Almost 70% of the watershed's natural asset area was rated fair, 2.45% poor and 7.72% excellent.

> [!example]- How does a woodland with 3 km of road through its 2 km² rate on road density? {Example}
> - Its road density is $3 / 2 = 1.5$ km per km².
> - That is between 1 and 2 km per km², so it rates medium on this metric.
> - Its overall condition also depends on the other eight metrics.

## Risk to an asset

A risk identification follows the inventory and condition assessment. At a November 2020 workshop, the Grindstone Creek partners ranked nine risks to the watershed's natural assets, among them flood, drought, illegal dumping and development pressure, by [[Risk Assessment#Likelihood and impact scoring|likelihood and impact scoring]]:

> $$\text{Risk Ranking} = \text{Likelihood of Occurrence} \times \text{Impact Severity}$$

- Each rating runs from 0 (none) to 5 (extremely likely, or extreme severity), so the ranking runs from 0 to 25.
- The ranking is converted to an overall rating of minor, moderate, major or severe.

The report then gives each subwatershed an average risk score, weighted by the area of each asset class in it:

> $$\text{Total Average Risk Score} = \frac{\sum_i a_i \, s_i}{\sum_i a_i}$$

- $s_i$ is the risk score of asset class $i$ (forest, swamp, marsh and so on) in the subwatershed.
- $a_i$ is that class's area in the subwatershed.

The report does not say how an asset class's score, which reaches 49 in its Table 14, is built from the nine risks' rankings.

> [!example]- What is the average risk score of a subwatershed with 30 ha of forest scoring 40 and 10 ha of swamp scoring 20? {Example}
> - The area-weighted sum is $30 \times 40 + 10 \times 20 = 1{,}400$.
> - The total area is $30 + 10 = 40$ ha.
> - The average risk score is $1{,}400 / 40 = 35$, closer to the forest's score because the forest covers more of the area.

Combining risk with condition picks out the assets to act on first. The report maps the natural assets in poor condition with a moderate risk rating: 31.75 ha in Clappison, 17.11 ha in Sassafras, and under 1 ha in Lower Grindstone, whose average risk score of 44 is the highest of any subwatershed.

> [!trap] Reading the average risk score alone
> A high average risk score does not mean many assets are in trouble. Lower Grindstone has the highest average risk score but less than 1% of its area in poor condition with a moderate risk rating. The report reads that as a sign that managing its natural assets may have a high impact, not that most of them are failing.
