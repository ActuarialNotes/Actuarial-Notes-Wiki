---
id: "gi301-giadv-2020f-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Layer+of+Insurance
  - Concepts/Loss+Development
  - Concepts/Trend
  - Concepts/Reinsurance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:835944306373b0ef03e1472970e23efc983d9681c2133876b65259e7a75c5b15
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q1, p. 125, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q1, pp. 163-164, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F20ADVQ1, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F20ADVQ1, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2020f-q1.md
---

Casualty Reinsurance Company is writing a casualty per occurrence excess treaty for accident year 2021 covering the layer 750,000 excess of 250,000.

You are given the following information:

| Loss Experience Evaluated as of December 31, 2019 Accident Date | Untrended Loss | Untrended ALAE |
|---|---|---|
| July 1, 2017 | 200,000 | 150,000 |
| July 1, 2017 | 350,000 | 400,000 |
| July 1, 2018 | 225,000 | 0 |
| July 1, 2018 | 900,000 | 450,000 |
| July 1, 2019 | 250,000 | 50,000 |
| July 1, 2019 | 800,000 | 275,000 |

- All losses of at least 200,000 are shown.
- All policy limits throughout the experience period are 1,000,000 and are expected to remain at this level through 2021.
- On level subject premium is 10,000,000 for each year from 2017-2019.
- ALAE is allocated to layer in proportion to losses.
- Loss and ALAE trend are each 5% per year.
- The following accident year development factors are applicable to both loss and ALAE in the layer 750,000 excess of 250,000:

| 12-Ultimate | 2.40 |
|---|---|
| 24-Ultimate | 1.40 |
| 36-Ultimate | 1.10 |

Estimate the experience rating loss cost, including ALAE, as a percentage of the subject premium.

### Explanation

Step 1: Select the proper trend period for each loss, in years, as the difference

between the treaty year being priced (2021) and the year of the loss because all losses occurred at the midyear point.

| Accident Date | Trend Period |
|---|---|
| 7/1/2017 | 4 |
| 7/1/2017 | 4 |
| 7/1/2018 | 3 |
| 7/1/2018 | 3 |
| 7/1/2019 | 2 |
| 7/1/2019 | 2 |

Step 2: Calculate the trended loss in layer as the loss increased by the trend rate

(5%) over the trend period adjusted by the layer.

| Accident Date | Loss | Trended Loss | Trended Loss in Layer |
|---|---|---|---|
| 7/1/2017 | 200,000 | 243,101 | 0 |
| 7/1/2017 | 350,000 | 425,427 | 175,427 |
| 7/1/2018 | 225,000 | 260,466 | 10,466 |
| 7/1/2018 | 900,000 | 1,041,863 | 750,000 |
| 7/1/2019 | 250,000 | 275,625 | 25,625 |
| 7/1/2019 | 800,000 | 882,000 | 632,000 |

Step 3: Calculate the covered ALAE as the ALAE increased by the trend rate

(5%) over the trend period and allocated to the layer by using the ratio of the trended loss in layer to the trended loss.

| Accident Date | ALAE | Trended ALAE | Covered ALAE |
|---|---|---|---|
| 7/1/2017 | 150,000 | 182,326 | - |
| 7/1/2017 | 400,000 | 486,203 | 200,488 |
| 7/1/2018 | - | - | - |
| 7/1/2018 | 450,000 | 520,931 | 390,698 |
| 7/1/2019 | 50,000 | 55,125 | 5,125 |
| 7/1/2019 | 275,000 | 303,188 | 217,250 |

Step 4: Calculate the developed trended loss and ALAE for the layer by applying

the appropriate development factor based on the age of the loss to the combined trended claim and ALAE for the layer.

| Accident Date | Losses + ALAE | Development Factor | Developed Trended Layer Loss and ALAE |
|---|---|---|---|
| 7/1/2017 | - | 1.10 | - |
| 7/1/2017 | 375,915 | 1.10 | 413,507 |
| 7/1/2018 | 10,466 | 1.40 | 14,652 |
| 7/1/2018 | 1,140,698 | 1.40 | 1,596,978 |
| 7/1/2019 | 30,750 | 2.40 | 73,800 |
| 7/1/2019 | 849,250 | 2.40 | 2,038,200 |
| | | | 4,137,137 |

Step 5: Calculate the rate as the total developed trended layer loss and ALAE

divided by the total on level subject premium for the period 2017 to 2019.

4,137,137 / (3 × 10,000,000) = 13.8%

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F20ADVQ1*.

The solution for this question can be displayed in several different ways. The model solution in the Excel file is an example of one approach to display the solution.
