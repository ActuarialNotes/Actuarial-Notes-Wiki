---
id: "gi301-giadv-2023f-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2023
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
  content_hash: sha256:0739987854b59f5d40b2c5fcfe671c00b35e896724cb68cc1d56e2341d694575
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2023, Q1, pp. 147-148, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2023, Q1, pp. 190-191, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F23ADVQ1, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F23ADVQ1, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023f-q1.md
---

A reinsurer is pricing a property per risk excess treaty for accident year 2024 covering the layer 3,000,000 excess of 1,000,000.

You are given the following information:

| Loss ID | Accident Year | Untrended Loss Evaluated as of 12/31/2022 |
|---|---|---|
| 1 | 2019 | 900,000 |
| 2 | 2019 | 2,900,000 |
| 3 | 2020 | 1,600,000 |
| 4 | 2020 | 800,000 |
| 5 | 2021 | 700,000 |
| 6 | 2021 | 2,000,000 |
| 7 | 2022 | 1,800,000 |
| 8 | 2022 | 1,400,000 |

| Accident Year | On Level Subject Premium |
|---|---|
| 2019 | 15,000,000 |
| 2020 | 6,000,000 |
| 2021 | 6,500,000 |
| 2022 | 7,500,000 |

- All losses of at least 500,000 are shown.
- Loss trend is 7% per year.
- Accident year development factors applicable to losses in the layer 3,000,000 excess of 1,000,000:

| 12-Ultimate | 2.00 |
|---|---|
| 24-Ultimate | 1.50 |
| 36-Ultimate | 1.25 |
| 48-Ultimate | 1.00 |

## Part a (3 points)

Calculate the annual experience rating loss cost for each year in 2019-2022.

### Explanation

Step 1: Apply trend to the individual ground-up losses to get the individual

trended ground-up losses.

Step 2: Apply the reinsurance terms to the individual trended ground-up losses to

get the individual trended layer losses.

Step 3: Multiply the individual trended layer losses by the appropriate

development factors to get the individual trended ultimate layer losses.

Step 4: Aggregate the individual trended ultimate layer losses by accident year. Step 5: Divide the trended ultimate layer losses by the subject premium to get the

loss cost for each year from 2019 to 2022.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F23ADVQ1*.

This part required understanding how to apply trend and development to individual layer losses. The following outlines the steps involved in the calculation that is included in the Excel solutions spreadsheet.

## Part b (1.5 points)

Changing weather patterns are creating uncertainty in the projection of future losses. To allow for this, the 2019-2022 losses are to be adjusted as follows:

| Increase in Losses | Probability |
|---|---|
| 0% | 50% |
| 10% | 30% |
| 20% | 20% |

Calculate the revised expected loss cost for each year in 2019-2022.

### Explanation

For each scenario (0% increase, 10% increase, 20% increase):

Step 1: Multiply the individual trended ground-up losses (from part (a) Step 1) by

the factor from each scenario (1, 1.1, 1.2) to get the individual trended ground-up losses by scenario.

Step 2: Apply the reinsurance terms to the individual trended ground-up losses to

get the individual trended layer losses by scenario.

Step 3: Multiply the individual trended layer losses by the appropriate

development factors to get the individual trended ultimate layer losses by scenario.

Step 4: Weight the individual trended ultimate layer losses by the scenario

probabilities to get the revised individual trended ultimate layer losses.

Step 5: Aggregate the revised individual trended ultimate layer losses by accident

year.

Step 6: Divide the revised trended ultimate layer losses by the subject premium to

get the loss cost for each year from 2019 to 2022.

### Examiner Report

This part involved understanding that the trended ultimate layer losses need to be calculated for each scenario and then weighted by the scenario probabilities. The following outlines the steps involved in the calculation that is included in the Excel solutions spreadsheet.

## Part c (0.5 points)

Explain why using the average of all years may not be appropriate for pricing the 2024 treaty.

### Explanation

The loss cost is increasing by accident year, so using the average would be inappropriate. There is a need to reevaluate the model.
