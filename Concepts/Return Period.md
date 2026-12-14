---
aliases:
  - Recurrence Interval
  - Annual Exceedance Probability
  - 100-Year Storm
  - 100-Year Flood
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ef1e7c453421d4573b0166e9ab8a13d4c97d98d9bf82b62b13896c4a8ee9d9b7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return Period.md
---

A **Return Period** is the average number of years between events of at least a given size, such as a storm's rainfall or a river's flood level. An event with a return period of $T$ years is called a 1-in-$T$ year event, and its annual exceedance probability, the probability that an event at least that large happens in any one year, $p$, is

> $$p = \frac{1}{T}$$

A 1-in-100 year storm has a 1% chance of being equalled or exceeded each year, and a 1-in-5 year storm a 20% chance. A larger return period means a rarer and larger event.

> [!example]- What is the annual exceedance probability of a 1-in-25 year flood? {Example}
> - The return period is $T = 25$ years.
> - The annual exceedance probability is $p = 1/25 = 0.04$, a 4% chance each year.

## Probability over several years

Each year is treated as independent, so the probability that a 1-in-$T$ year event happens at least once in $n$ years is

> $$1 - \left(1 - \frac{1}{T}\right)^{n}$$

- $n$ is the number of years, such as the design life of an asset or the term of a mortgage.

> [!example]- A culvert is built to last 50 years. What is the probability that the 1-in-100 year storm happens at least once in its life? {Example}
> - The probability of no such storm in one year is $1 - 1/100 = 0.99$.
> - The probability of none in 50 years is $0.99^{50} = 0.605$.
> - The probability of at least one is $1 - 0.605 = 0.395$, about 40%.

> [!example]- What is the probability that a 1-in-25 year flood happens at least once in 25 years? {Example}
> - The probability of none in 25 years is $0.96^{25} = 0.360$.
> - The probability of at least one is $1 - 0.360 = 0.640$, about 64%, not 100%.

## Return periods as design standards

Infrastructure is sized to carry the event of a chosen return period. The return period and the storm's duration are read off an [[Intensity-Duration-Frequency Curve|intensity-duration-frequency curve]] to give the rainfall a drain must handle. Ontario's [[O. Reg. 588-17 Asset Management Planning for Municipal Infrastructure (Ontario - 2017)|O. Reg. 588/17]] asks a municipality to report two levels of service for its stormwater assets: the percentage of properties resilient to a 100-year storm, and the percentage of the stormwater management system resilient to a 5-year storm.

Flood damage is estimated in the same way for floods of several return periods, and the damages are combined into the [[Stage-Damage Curve#Expected annual damage|expected annual damage]].

## Changing return periods

A return period is estimated from the historical record, so it assumes the climate that produced the record. As [[Climate Change|climate change]] makes heavy rainfall more intense, the return periods of heavy storms shorten: a storm that was 1-in-100 becomes more frequent. The [[Hamilton Climate Change Impact Adaptation Plan (City of Hamilton - 2022)|City of Hamilton's adaptation plan]] projects the 5-minute rainfall rate of its 100-year event to rise from 189.76 mm/h at baseline to 214.53 mm/h in 2050. Climate change-scaled IDF curves give the rainfall of each return period for a future period instead.

> [!trap] Dividing years by the return period
> Over 50 years, a 1-in-100 year storm does not have a $50/100 = 50\%$ chance. Multiply the yearly probabilities of no storm, $0.99^{50}$, and subtract from one, which gives about 40%.
