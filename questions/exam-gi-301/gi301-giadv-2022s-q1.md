---
id: "gi301-giadv-2022s-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Reinsurance
  - Concepts/Layer+of+Insurance
  - Concepts/Loss+Development
  - Concepts/Trend
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d4aa77f837ceb4cf93af2547b82ef4b1a2772a0c1247a900984cdfb7c78ed985
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022s-q1.md
---

A reinsurance company is writing a casualty per occurrence excess treaty for accident year 2023 covering the layer 500,000 excess of 250,000.

You are given the following information:

| Loss Experience Evaluated as of December 31, 2021 Accident Date | Untrended Loss | Untrended ALAE |
|---|---|---|
| 7/1/2019 | 400,000 | 250,000 |
| 7/1/2020 | 900,000 | 600,000 |
| 7/1/2021 | 250,000 | 300,000 |

- All losses of at least 200,000 are shown.
- All policy limits throughout the experience period are 750,000 and are expected to remain at this level through 2023.
- On level subject premium is 4,000,000 for each year from 2019-2021.
- ALAE is allocated to layer in proportion to losses.
- Loss and ALAE trend are each 5% per year.
- The treaty premium is set at 15% of the subject premium base.

The following accident year development factors are applicable to both loss and ALAE in the layer 500,000 excess of 250,000:

| 12-Ultimate | 2.30 |
|---|---|
| 24-Ultimate | 1.35 |
| 36-Ultimate | 1.10 |

## Part a (3 points)

Calculate the annual treaty loss ratios including ALAE for each accident year, 2019-2021 (at the 2023 level).

### Explanation

- The trend period is 2 years for accident year (AY) 2021, 3 years for AY 2020 and 4 years for AY 2019.
- The loss development factors are 2.30 for AY 2021, 1.35 for AY 2020 and 1.10 for AY 2019.
- For each AY, the treaty premium is 15% of the subject premium base (i.e., 600,000).

For each AY:

- trended loss is the untrended loss trended by 5% per year for the trend period
- trended loss in the layer is determined from the trended loss
- trended ALAE is the untrended ALAE trended by 5% per year for the trend period
- ALAE covered for the layer is the trended ALAE times the ratio of trended loss in the layer to the trended loss
- developed loss and ALAE for the layer is the trended loss in the layer plus the ALAE covered for the layer times the loss development factor
- the treaty loss ratio is the developed loss and ALAE for the layer divided by the treaty premium

| AY | Trended Loss | Loss in Layer | Trended ALAE | Developed Loss + ALAE | Treaty Premium | Treaty Loss Ratio |
|---|---|---|---|---|---|---|
| 2019 | 486,203 | 236,203 | 303,877 | 422,212 | 600,000 | 70.4% |
| 2020 | 1,041,863 | 500,000 | 694,575 | 1,125,000 | 600,000 | 187.5% |
| 2021 | 275,625 | 25,625 | 330,750 | 129,663 | 600,000 | 21.6% |

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

## Part b (1.5 points)

The reinsurance company is considering introducing a swing plan as follows:

- Retro Premium = (Actual Layer Losses) x 100/80
- Provisional Rate = 15%
- Maximum Premium = 20% x Subject Premium
- Minimum Premium = 10% x Subject Premium

Calculate the annual treaty loss ratios including ALAE with the proposed swing plan for each accident year, 2019-2021 (at the 2023 level).

### Explanation

For each AY:

- the loaded amount of loss and ALAE is the developed loss and ALAE for the layer from part (a) loaded by the retro premium factor of 100/80
- the layer swing-rated premium is the loaded amount of loss and ALAE for the layer subject to a minimum of 10% of subject premium (400,000) and a maximum of 20% of subject premium (800,000)
- the revised treaty loss ratio is the developed loss and ALAE for the layer divided by the layer premium

| AY | Developed Loss + ALAE | Loaded Loss + ALAE | Swing- rated Premium | Treaty Loss Ratio |
|---|---|---|---|---|
| 2019 | 422,212 | 527,765 | 527,765 | 80.0% |
| 2020 | 1,125,000 | 1,406,250 | 800,000 | 140.6% |
| 2021 | 129,663 | 162,078 | 400,000 | 32.4% |

## Part c (0.5 points)

Provide one argument for and one argument against introducing the swing plan.

### Explanation

For: It can reduce the volatility in the annual treaty loss ratios.

Against: The treaty loss ratio for the 3-year period combined with swing rating is higher than the treaty loss ratio without swing rating.

### Examiner Report

There are several arguments that could be made for and against the swing plan. Only one of each was required for full credit. The model solution is an example of a full credit solution.
