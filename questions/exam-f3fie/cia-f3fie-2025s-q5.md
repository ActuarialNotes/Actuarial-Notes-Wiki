---
id: "cia-f3fie-2025s-q5"
exam: "Exam F3FIE"
topic: "Interest Rate Risk"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
no_solution: true
year: 2025
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Risk+Mitigation
  - Concepts/FCT
  - Concepts/Scenario+Analysis
points: 12
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3bf72e74ced7ba9c5ace7824ccd8f14fae84026a61f0ccaa3a2babd6388f3a92
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3fie/cia-f3fie-2025s-q5.md
---

FIE Life has been offering a single-premium deferred annuity for decades. As of March 31 (the last quarter), the total assets and liabilities associated with this line of business were \$1 billion and \$0.8 billion, respectively. At that time, the actuaries within the risk management team had implemented the Redington immunization strategy to mitigate interest rate risk for this business.

However, by June 30, the interest rate term structure had shifted, resulting in a significant \$141-million loss to surplus within this line of business. The senior management was alarmed by this unexpected outcome. They have hired you as an external consultant to investigate the cause of the loss and provide recommendations.

The actuary at FIE Life has provided you with the following data as of March 31:

| | Market value (\$ millions) | Duration | Convexity |
|---|---|---|---|
| Assets | 1,000 | 10.84 | 112.7 |
| Liabilities | 800 | 13.55 | 98.24 |

Term structure of interest rates as of March 31 (last quarter)

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3fie-2025s-q5-1.png)

Term structure of interest rates as of June 30 (now)

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3fie-2025s-q5-2.png)

Key rate durations as of March 31 (last quarter)

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3fie-2025s-q5-3.png)

\* These numbers are based on a 100-basis-point change in key rates.

## Part a (2 points)

Evaluate whether the Redington immunization was implemented in the last quarter. Please use the "F3FIE 5a" tab in the Excel sheet to provide your answer.

| 3 months | 6 months | 1 year | 2 years | 3 years | 5 years | 7 years | 10 years | 20 years | 30 years |
|---|---|---|---|---|---|---|---|---|---|
| 3.01% | 3.05% | 3.09% | 3.16% | 3.29% | 3.35% | 3.73% | 4.74% | 5.01% | 5.08% |

Term structure of interest rates as of June 30th (Now)

| 3 months | 6 months | 1 year | 2 years | 3 years | 5 years | 7 years | 10 years | 20 years | 30 years |
|---|---|---|---|---|---|---|---|---|---|
| 4.01% | 3.97% | 3.85% | 3.72% | 3.63% | 3.56% | 3.72% | 3.81% | 3.75% | 3.67% |

| Key rate durations as of March 31st (Last Quarter) |  |  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|
|  | 3 months | 6 months | 1 year | 2 years | 3 years | 5 years | 7 years | 10 years | 20 years | 30 years |
| Key Rate Duration (Assets) | 0.05 | 0.35 | 0.82 | 1.67 | 1.84 | 1.42 | 2.85 | 2.81 | 2.24 | -3.21 |
| Key Rate Duration (Liabilities) | -0.06 | -0.21 | -0.82 | -0.67 | -0.84 | 1.72 | 2.85 | 3.73 | 3.64 | 4.21 |

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (2 points)

Analyze why the Redington immunization did not work in this case. Please use the "F3FIE 5b" tab in the Excel sheet to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (3 points)

To gain a deeper understanding of the dynamics between assets and liabilities, you decide to perform duration calculations under the following scenarios:

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3fie-2025s-q5-4.png)

- Scenario #1 is the term structure of interest rates as of June 30.
- The other scenarios are developed based on historical scenarios.
- All the assets are invested in fixed-income securities.

Identify which type of term structure each scenario is and analyze its impact on surplus. Please use the "F3FIE 5c" tab in the Excel sheet to provide your answer.

| 1 | 4.01% | 3.97% | 3.85% | 3.72% | 3.63% | 3.56% | 3.72% | 3.81% | 3.75% | 3.67% |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 4.62% | 4.53% | 4.32% | 4.06% | 3.84% | 3.69% | 3.72% | 3.69% | 3.62% | 3.13% |
| 3 | 5.17% | 4.92% | 4.74% | 4.54% | 4.20% | 3.51% | 3.70% | 3.22% | 3.15% | 2.73% |
| 4 | 3.51% | 3.55% | 3.59% | 3.66% | 3.79% | 3.85% | 4.23% | 5.24% | 5.51% | 5.58% |
| 5 | 4.01% | 4.05% | 4.09% | 4.16% | 4.29% | 4.35% | 4.73% | 5.74% | 6.01% | 6.08% |
| 6 | 2.51% | 2.55% | 2.59% | 2.66% | 2.79% | 2.85% | 3.23% | 4.24% | 4.51% | 4.58% |
| 7 | 2.01% | 2.05% | 2.09% | 2.16% | 2.29% | 2.35% | 2.73% | 3.74% | 4.01% | 4.08% |
| 8 | 3.07% | 3.13% | 3.16% | 3.25% | 3.38% | 3.43% | 3.72% | 4.17% | 4.12% | 3.78% |
| 9 | 3.10% | 3.13% | 3.17% | 3.25% | 3.38% | 3.41% | 3.72% | 3.87% | 3.51% | 3.01% |
| 10 | 3.08% | 3.12% | 3.15% | 3.23% | 3.35% | 3.45% | 3.70% | 3.19% | 3.12% | 2.63% |

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (3 points)

Suggest two risk mitigation methods to minimize the overall interest rate risk exposures on surplus in this case. For each suggestion, identify two considerations on implementation. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part e (2 points)

Your team is working with the Appointed Actuary to develop the financial condition testing (FCT) report. As the loss to surplus was significant in the single-premium deferred annuity, the Appointed Actuary will conduct a detailed analysis on this block of business and all other products related to the interest rate risk.

Suggest five items that the Appointed Actuary should do and/or consider related to interest rate risk in the FCT report and justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
