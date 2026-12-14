---
aliases:
  - Curve Number
  - Runoff Curve Number
  - Curve Number Method
  - SCS Curve Number Method
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:15fb3b1d3c1b892de9dd08b3e4571dffc141a0f34aabf57f8637474a3beec2d8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/SCS Curve Number.md
---

An **SCS Curve Number** (CN) is the number the US Natural Resources Conservation Service (NRCS) assigns to a hydrologic soil-cover complex, a combination of soil and land cover, to estimate how much of a storm's rainfall becomes direct runoff. A higher curve number means a higher runoff potential.

With rainfall $P$ and the potential maximum retention after runoff begins, $S$, both in inches, the depth of direct runoff for $P > 0.2S$ is

> $$Q = \frac{(P - 0.2S)^2}{P + 0.8S}$$

- $Q$ is the depth of direct runoff, in inches.
- $0.2S$ is the initial abstraction $I_a$: the rainfall lost to interception, early infiltration and surface depression storage before runoff begins. When $P \le 0.2S$, $Q = 0$.

The curve number is a transformation of $S$:

> $$\text{CN} = \frac{1000}{10 + S}$$

- With $S$ in millimetres, $\text{CN} = 1000 / (10 + S/25.4)$.

Time and rainfall intensity are not variables in the method. The curve numbers themselves are read from tables in the [[National Engineering Handbook Part 630 Hydrology (USDA NRCS - 2025)|National Engineering Handbook, Part 630]], by hydrologic soil group and land use. Impervious areas and water surfaces are always CN 98.

> [!example]- How much direct runoff does 4.3 inches of rain produce on pasture in good condition with CN 74? {Example}
> - The retention is $S = 1000/74 - 10 = 3.51$ inches.
> - The initial abstraction is $0.2S = 0.70$ inches, less than the rainfall, so there is runoff.
> - The runoff is $Q = (4.3 - 0.70)^2 / (4.3 + 0.8 \times 3.51) = 12.94 / 7.11 = 1.82$ inches.
> - So 42% of the rainfall becomes direct runoff.

> [!idea] The idea
> Runoff is not proportional to the curve number, so a change in the curve number must be run through the equation rather than scaled.

The handbook's curve numbers are for average conditions, the antecedent runoff condition II. For dry conditions (ARC I) and wetter conditions (ARC III) the pasture's CN 74 becomes 55 and 88. The same 4.3 inches of rain then gives 0.65 and 3.01 inches of runoff, 36% and 165% of the 1.82 inches at CN 74.

## Watersheds with more than one soil-cover complex

A watershed with more than one hydrologic soil-cover complex has a curve number for each. The handbook gives two ways to estimate its runoff. The **weighted runoff** method computes $Q_i$ for each complex and weights it by area $A_i$:

> $$Q = \frac{\sum_i A_i Q_i}{\sum_i A_i}$$

The **weighted curve number** method weights the curve numbers by area and computes one runoff from the result:

> $$\text{CN} = \frac{\sum_i A_i \,\text{CN}_i}{\sum_i A_i}$$

The weighted runoff always gives the correct result for the data, but takes more work. Where the curve numbers are close, the two give close answers.

> [!example]- What is the direct runoff from 5.1 inches of rain on this 630-acre watershed, by each method? {Example}
> The watershed has 400 acres of contoured row crop (CN 75) and 230 acres of contoured rotation meadow (CN 69).
>
> > [!answer]-
> > - Row crop: $S = 3.33$ and $Q = (5.1 - 0.67)^2 / (5.1 + 2.67) = 2.53$ inches.
> > - Meadow: $S = 4.49$ and $Q = (5.1 - 0.90)^2 / (5.1 + 3.59) = 2.03$ inches.
> > - Weighted runoff: $(400 \times 2.53 + 230 \times 2.03) / 630 = 1{,}479 / 630 = 2.35$ inches.
> > - Weighted curve number: $(400 \times 75 + 230 \times 69) / 630 = 45{,}870 / 630 = 72.8$, which gives $S = 3.73$ and $Q = 2.34$ inches.
> > - The curve numbers are close, so the two methods agree to 0.01 inches.

> [!trap] Weighting very different curve numbers
> Where a watershed mixes curve numbers far apart, such as woods and bare soil, the weighted curve number under- or over-estimates the runoff depending on the size of the storm. Use the weighted runoff there.
