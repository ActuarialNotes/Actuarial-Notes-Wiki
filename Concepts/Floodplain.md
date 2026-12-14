---
aliases:
  - Flood Plain
  - Flood Hazard Area
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e7310bcc6d8153b3b1b00338274e2f847ec4b88360e2c947a7f6b2ff1964cba8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Floodplain.md
---

A **Floodplain** is the low land beside a river, lake or coast that water covers when it floods. For planning and insurance, the floodplain that matters is the mapped flood hazard area: the land covered by a chosen design flood. In Canada the minimum design flood for delineating flood hazard areas is the flood with an annual exceedance probability of 0.01, the 1-in-100 year flood, and many jurisdictions use a larger one, such as the 0.005 flood.

A property on the edge of a 1-in-100 year floodplain floods when the design flood comes. Over $n$ years, the probability that it does at least once is the [[Return Period#Probability over several years|probability over several years]] of a 1-in-100 year event:

> $$1 - (1 - 0.01)^{n}$$

> [!example]- What is the probability that a home on the edge of the 1-in-100 year floodplain floods at least once during a 25-year mortgage? {Example}
> - The probability of no design flood in one year is $0.99$.
> - The probability of none in 25 years is $0.99^{25} = 0.778$.
> - The probability of at least one is $1 - 0.778 = 0.222$, about 22%.

A home inside the floodplain, lower than its edge, floods in smaller and more frequent floods as well, so its probability is higher.

## The area next to the floodplain

Flood damage does not stop at the flood line. A high water table can damage basements below the floodwater elevation, and basements outside the flood hazard area can be damaged by [[Sewer Backup Coverage|sewer backup]] or ground seepage. The [[Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure (NRCan - 2021)|federal flood damage guidelines]] therefore count an "adjacent-to" area as well, delineated at two dwelling units or 75 m beyond the design flood line, when estimating damage.

> [!example]- A study counts damage only inside the 1-in-100 year flood line. What does it leave out? {Example}
> - It leaves out basements in the adjacent-to area, which can flood from sewer backup or seepage when the design flood comes.
> - The guidelines add the area within two dwelling units or 75 m of the flood line to the count.

## Floodplains and insurance

One flood damages every property in a floodplain at once, so floodplain losses are correlated, and the owners most likely to buy [[Flood Insurance|flood insurance]] are those living in it. Both are reasons residential flood was long uninsurable in Canada. Property-level flood mapping now lets insurers price each home's own risk, with a [[Risk-Based Premium|risk-based premium]].

National susceptibility maps are coarser. Natural Resources Canada's [[Flood Susceptibility Index (NRCan - 2022)|Flood Susceptibility Index]] gives the probability of flooding at a 30 m cell size, and is not recommended for use at the pixel or street level.

> [!trap] Treating the flood line as the edge of the risk
> A property just outside the 1-in-100 year flood line is not free of flood risk. It floods in rarer floods, and its basement can flood from sewer backup or seepage in the design flood itself.
