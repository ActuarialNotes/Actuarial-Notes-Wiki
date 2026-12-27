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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:002960bcf8bbc747d84b1c9668ab8b2a85db5d1234996c45ed5675765179dc1b
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2021, Q8, pp. 134-135, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2021, Q8, pp. 174-175, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F21ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F21ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F21ADVQ8*.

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
