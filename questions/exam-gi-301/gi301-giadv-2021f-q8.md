---
id: "gi301-giadv-2021f-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Reinsurance
  - Concepts/Layer+of+Insurance
  - Concepts/Trend
  - Concepts/Loss+Development
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2fa85562a5926ac7bcb175366103ec0f5cff34b1730cc5ea96aae47d4e931a98
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q8.md
---

A reinsurer is pricing a property per risk excess treaty for accident year 2022 covering the layer 3,000,000 excess of 1,000,000.

You are given the following information:

| Loss ID | Accident Year | Untrended Loss Evaluated as of 12/31/2020 |
|---|---|---|
| 1 | 2018 | 1,100,000 |
| 2 | 2018 | 2,100,000 |
| 3 | 2019 | 900,000 |
| 4 | 2019 | 1,400,000 |
| 5 | 2020 | 800,000 |
| 6 | 2020 | 1,800,000 |

- All losses of at least 500,000 are shown.
- On level subject premium is 5,000,000 for each year from 2018-2020.
- Loss trend is 5% per year.
- The insured value of each property is 6,000,000.
- Accident year development factors applicable to losses in the layer 3,000,000 excess of 1,000,000:

| 12-Ultimate | 1.50 |
|---|---|
| 24-Ultimate | 1.25 |
| 36-Ultimate | 1.00 |

## Part a (2 points)

Estimate the experience rating loss cost as a percentage of the subject premium.

### Explanation

For each loss, calculate the developed trended layer loss as follows:

- The untrended loss amount times the trend factor gives the trended loss. The trend factor is 1.05^(2022 – AY for loss).
- Take the layer portion of the trended loss to get the trended layer loss.
- Apply the LDF to the trended layer loss to get the developed trended layer loss. Note that the LDF for AY 2018 layer losses is 1.00, the LDF for AY 2019 layer losses is 1.25 and the LDF for AY 2020 layer losses is 1.50.

The rate is the sum of the developed trended layer losses, 4,194,542, divided by the total subject premium for the three years, 3 × 5,000,000. This equals 28.0%.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

## Part b (0.5 points)

Define free cover.

### Explanation

This refers to an experience rating in which no losses trend into the highest portion of the layer being priced.

## Part c (2 points)

The following exposure factors are considered appropriate for pricing this treaty:

| Percent of Insured Value | Exposure Factor |
|---|---|
| 10% | 30% |
| 20% | 50% |
| 30% | 61% |
| 40% | 69% |
| 50% | 75% |
| 60% | 80% |
| 70% | 85% |
| 80% | 89% |
| 90% | 92% |
| 100% | 95% |
| 110% | 98% |
| 120% | 100% |

Calculate a revised loss cost as a percentage of the subject premium using these exposure factors to estimate the cost of free cover.

### Explanation

Select 2,000,000 excess of 1,000,000 for experience rating and 1,000,000 excess of 3,000,000 as free cover for exposure rating. Experience rating gives 28.0% for 2,000,000 excess of 1,000,000.

For each layer, calculate the percentage of insured value for the top and bottom of the layer and obtain the exposure factors for these percentages using the table provided.

Then calculate the difference of these exposure factors for each layer. The rate for the free cover is the experience rate times the ratio of the exposure factor difference for the free cover layer to the exposure factor difference for the experience rating layer. This equals 7.4%.

The revised loss cost is then 28.0% + 7.4% = 35.3%.

## Part d (0.5 points)

Assess whether the loss cost percentage you calculated in part (c) would be appropriate for pricing coverage on properties with insured values of 12 million.

### Explanation

This would not be appropriate as the factors used are based on properties with insured values of 6 million.
