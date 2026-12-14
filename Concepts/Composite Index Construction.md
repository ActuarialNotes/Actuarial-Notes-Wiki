---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7d86ff6b91261b9a96aa8661d6bd4ec0b90097de5e9ee160518dd9aa4c4738a0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Composite Index Construction.md
---

**Composite Index Construction** is the building of one score for each small area out of several indicators measured there, so that areas can be compared and ranked on something no single indicator captures. The [[Marginalization Index|Ontario Marginalization Index]], NRCan's [[Flood Susceptibility Index (NRCan - 2022)|Flood Susceptibility Index]] and [[HealthyPlan.City (HealthyDesign.City - 2023)|HealthyPlan.City]] are each built in these steps:

1. **Choose the indicators.** ON-Marg began with 42 census variables found by a literature review of social marginalization. The Flood Susceptibility Index began with 28 terrain, land, water and climate variables.
2. **Reduce and weight them.** ON-Marg's [[Principal Components Analysis|principal component factor analysis]] cut the 42 variables to 18 in four dimensions, and each dimension's weights are its factor loadings. The Flood Susceptibility Index chose its variables with a [[Random Forest|random forest]] procedure and let a model trained on past floods weight them.
3. **Put every area on one scale.** A score can be standardized, ranked into equal groups, or rescaled.
4. **Combine the dimensions,** if they are to be combined, by a stated rule.
5. **Fill the gaps and aggregate.** Suppressed values are taken from a larger area, and scores for a larger area are averages of its small areas.

## Scales

The readings use three scales:

- A **factor score** is standardized to a mean of zero and a [[Standard Deviation|standard deviation]] of one across all areas, so it measures distance from the average area in standard deviations.
- A **rank group** sorts the areas into equal groups by score. ON-Marg uses quintiles, 1 to 5 across Ontario, and HealthyPlan.City uses deciles, 1 to 10 within each city.
- A **rescaled probability** is a model's output multiplied by a constant. The Flood Susceptibility Index's models give a value from 0 (no flooding) to 1 (flooding), multiplied by 100 to avoid storing decimals.

> [!example]- How many of Ontario's 20,468 dissemination areas are in each ON-Marg quintile? {Example}
> - Quintiles split the areas into five equal groups.
> - $20{,}468 / 5 = 4{,}093.6$, so each quintile holds about 4,094 dissemination areas.

> [!example]- A dissemination area's material resources factor score is 1.5. What does that mean? {Example}
> - Factor scores have a mean of zero and a standard deviation of one across Ontario's areas.
> - The area is 1.5 standard deviations above the average area.
> - A higher score means more marginalized, so the area is more marginalized on material resources than the average area.

A rank group is relative to the areas it was ranked among. ON-Marg's quintiles are province-wide, and its user guide says they may be re-made from the factor scores of one city alone. HealthyPlan.City ranks each city's blocks within that city.

## Combining two dimensions

ON-Marg combines its four quintiles into a [[Marginalization Index#Summary score|summary score]] only when every dimension is associated with the outcome in the same direction. HealthyPlan.City combines two ranks by a rule instead: a dissemination block is an **Equity Priority** when its rank for the share of a vulnerable population is above 5 and its rank for a built-environment indicator is below 6. A low built-environment rank means fewer benefits or more risk than the city's median.

> [!example]- A block ranks 8 on its share of low-income residents and 3 on tree canopy cover. Is it an Equity Priority? {Example}
> - The vulnerable population rank, 8, is above 5.
> - The tree canopy rank, 3, is below 6.
> - Both conditions hold, so the block is an Equity Priority.

> [!example]- A block ranks 5 on its share of children and 2 on transit stops within a 500 m walk. Is it an Equity Priority? {Example}
> - The vulnerable population rank must be above 5, and 5 is not.
> - The block is not an Equity Priority, however low its transit rank.

## Missing and suppressed values

Where Statistics Canada suppressed a dissemination area's value for confidentiality or data quality, ON-Marg took the indicator from a larger area: the census tract where there is one, otherwise the census subdivision or the aggregate dissemination area, whichever has the smaller population. An area whose value is suppressed and unavailable at every larger scale gets no score.

> [!example]- Which area supplies this dissemination area's suppressed low-income share? {Example}
> The dissemination area is in no census tract. Its census subdivision has 12,000 people and its aggregate dissemination area 6,500.
>
> > [!answer]-
> > - With no census tract, the value comes from the census subdivision or the aggregate dissemination area.
> > - The rule takes the one with the smaller population.
> > - $6{,}500 < 12{,}000$, so the aggregate dissemination area supplies the value.

Scores for areas larger than a dissemination area are [[Marginalization Index#Scores for larger areas|population-weighted averages]] of the small areas' factor scores.

> [!trap] Reading an index below the scale it was built for
> The Flood Susceptibility Index is published at a 30 m cell size, but NRCan does not recommend it at the pixel or street level because of the uncertainty in the modelling. It is meant for national, provincial or regional use, as a guide to areas for further study. An area index read as a fact about one property or one person goes past what it measures.
