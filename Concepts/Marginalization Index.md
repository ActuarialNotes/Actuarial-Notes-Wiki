---
aliases:
  - ON-Marg
  - Ontario Marginalization Index
  - CAN-Marg
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6b925abe332508916d66a3e20210143ec3630467ea4f6dfa00da86bef595d711
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Marginalization Index.md
---

A **Marginalization Index** is an area-based measure of how marginalized the population of each small geographic area is, built from census data. The [[Ontario Marginalization Index (Public Health Ontario - 2023)|Ontario Marginalization Index]] (ON-Marg) scores every [[Dissemination Area|dissemination area]] in Ontario on four dimensions, each derived from census indicators by [[Principal Components Analysis|principal component factor analysis]]:

| Dimension (2021 name) | Earlier name | Census indicators include |
| :--- | :--- | :--- |
| Households and dwellings | Residential instability | People living alone, dwellings not owned, people who moved in the past 5 years |
| Material resources | Material deprivation | Low income, lone-parent families, income from government transfers, dwellings needing major repair |
| Age and labour force | Dependency | People aged 65 and older, the dependency ratio, people not in the labour force |
| Racialized and newcomer populations | Ethnic concentration | Recent immigrants, people who self-identify as a visible minority |

Each dimension is given in two forms:

- A **factor score**, standardized to a mean of zero and a [[Standard Deviation|standard deviation]] of one across Ontario's areas, where a higher score means more marginalized.
- A **quintile**, from 1 (the least marginalized 20% of areas) to 5 (the most marginalized 20%).

A 5 on material resources means the area is in the most marginalized 20% of Ontario's areas on that dimension.

## Summary score

The four dimensions can be combined into one score only when each is associated with the outcome being studied in the same direction. The summary score of an area is then

> $$\text{Summary Score} = \frac{Q_1 + Q_2 + Q_3 + Q_4}{4}$$

- $Q_1, Q_2, Q_3, Q_4$ are the area's quintiles on the four dimensions.
- The score runs from 1 (low marginalization) to 5 (high marginalization).
- Factor scores cannot be combined into a summary score.

> [!example]- A dissemination area's quintiles are 4, 5, 3 and 2. What is its summary score? {Example}
> - The quintiles add to $4 + 5 + 3 + 2 = 14$.
> - The summary score is $14 / 4 = 3.5$, above the middle of the 1 to 5 scale.

## Scores for larger areas

For an area made of several dissemination areas, such as a ward, each dimension's factor score is the population-weighted average of its dissemination areas' scores:

> $$\bar{s} = \frac{\sum_{i} n_i s_i}{\sum_{i} n_i}$$

- $s_i$ is the factor score of dissemination area $i$.
- $n_i$ is its population.

Quintiles for the larger areas can then be made from the averages.

> [!example]- What is the material resources score of this three-area ward? {Example}
> The ward's dissemination areas are:
>
> | Area | Population | Material resources score |
> | :--- | ---: | ---: |
> | 1 | 500 | 1.2 |
> | 2 | 600 | −0.4 |
> | 3 | 400 | 0.3 |
>
> > [!answer]-
> > - The weighted sum is $500 \times 1.2 + 600 \times (-0.4) + 400 \times 0.3 = 600 - 240 + 120 = 480$.
> > - The population is $500 + 600 + 400 = 1{,}500$.
> > - The ward's score is $480 / 1{,}500 = 0.32$, more marginalized than Ontario's average area.

A weighted average can hide variation inside a large area. The user guide's example is East Toronto, whose average material resources quintile is 5 while it holds pockets of low, moderate and high marginalization.

> [!trap] Treating an area's score as a person's
> The index describes areas, not people. Not everyone in a marginalized area is marginalized, so a score assigned to a person by where they live is a proxy. The guide advises using the smallest area, the dissemination area, because this ecological fallacy grows with the size of the unit.
