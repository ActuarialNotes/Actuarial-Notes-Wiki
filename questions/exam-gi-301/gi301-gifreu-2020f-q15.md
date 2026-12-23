---
id: "gi301-gifreu-2020f-q15"
exam: "Exam GI-301"
originally_exam: "Exam GIFREU"
topic: "Retrospective Premium Reserve"
learning_objective: "Specialized Ratemaking Topics"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Retrospective+Premium+Reserve
  - Concepts/Retrospective+Rating
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bd0e494dff7065224e7102eb6fbfb85ae7cb7d71923088522d2b612f5df50db9
  sources:
    - "SOA Exam GI 301 curated past questions, GIFREU, Fall 2020, Q15, p. 100, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIFREU, Fall 2020, Q15, pp. 125-126, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F20FREUQ15, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F20FREUQ15, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-gifreu-2020f-q15.md
---

U.S. general insurer, WFH General, writes retrospectively rated workers

compensation policies. You have the following information for WFH's retrospectively rated policies. Amounts in the second table are in millions of dollars (\$M) as indicated.

| | Retro Adjustment Period | | | | |
|---|---|---|---|---|---|
| | 1 | 2 | 3 | 4 | 5 |
| Loss Evaluation Age in Months | 18 | 30 | 42 | 54 | 66 |
| Selected Premium Development to Loss Development (PDLD) Ratio | 1.755 | 0.625 | 0.475 | 0.325 | 0.000 |
| Percentage of Loss Emerged Since Prior Evaluation | 76% | 12% | 6% | 4% | 2% |

| | Policy Year | | | | |
|---|---|---|---|---|---|
| | 2014 | 2015 | 2016 | 2017 | 2018 |
| Completed Retro Adjustments as of 12/31/2019 | 4 | 3 | 2 | 1 | 0 |
| Reported Losses as of 12/31/2019 (\$M) | 180 | 169 | 108 | 102 | 78 |
| Losses Reported at Prior Retrospective Adjustment (\$M) | 179 | 166 | 104 | 90 | 0 |
| Premium Booked at Prior Retrospective Adjustment (\$M) | 230 | 228 | 170 | 162 | 0 |
| Premium Booked as of 12/31/2019 (\$M) | 230 | 226 | 170 | 165 | 155 |

| | Development age in months | | | | |
|---|---|---|---|---|---|
| | 12 | 24 | 36 | 48 | 60 |
| Cumulative Development Factors for Reported Policy Year Losses (i.e., reported loss age-to-ultimate factors) | 3.075 | 1.325 | 1.133 | 1.030 | 1.008 |

- Premiums for policy years 2018 and prior are fully earned as of year-end 2019.
- Assume that no losses are reported for a policy year after 66 months of development.
- None of the unbilled premiums from the retrospectively rated policies are secured.

The responses for all parts of this question are to be provided in the Excel spreadsheet.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *F20FREUQ15*.

*Part (b) is no longer on this exam and left out.*

## Part a (4.5 points)

Calculate the premium asset on WFH's retrospectively rated policies as of Dec. 31, 2019.

### Explanation

$\mathrm{CPDLD}_{1}$ = (76% × 1.755 + 12% × 0.625 + 6% × 0.475 + 4% × 0.325 + 2% × 0.0) /

(76% + 12% + 6% + 4% + 2%) = 1.4053

$\mathrm{CPDLD}_{2}$ = (12% × 0.625 + 6% × 0.475 + 4% × 0.325 + 2% × 0.0) / (12% + 6% + 4%

+ 2%) = 0.4854

$\mathrm{CPDLD}_{3}$ = (6% × 0.475 + 4% × 0.325 + 2% × 0.0) / (6% + 4% + 2%) = 0.3458

$\mathrm{CPDLD}_{4}$ = (4% × 0.325 + 2% × 0.0) / (4% + 2%) = 0.2167

$\mathrm{CPDLD}_{5}$ = (2% × 0.0) / (2%) = 0

| | | 2014 | 2015 | 2016 | 2017 | 2018 | Total |
|---|---|---|---|---|---|---|---|
| Reported Losses as of 12/31/19 (\$M) | A | 180 | 169 | 108 | 102 | 78 | |
| Development factor | B | 1 | 1.008 | 1.03 | 1.133 | 1.325 | |
| Percent earned | C | 100% | 100% | 100% | 100% | 100% | |
| Ultimate losses | D = A×B×C | 180.00 | 170.35 | 111.24 | 115.57 | 103.35 | |
| Losses Reported at Prior Retrospective Adjustment (\$M) | E | 179 | 166 | 104 | 90 | 0 | |
| Expected loss emergence | F = D – E | 1.00 | 4.35 | 7.24 | 25.57 | 103.35 | |
| CPDLD | G as calculated | 0 | 0.2167 | 0.3458 | 0.4854 | 1.4503 | |
| Premium Booked at Prior Retrospective Adjustment (\$M) | H | 230 | 228 | 170 | 162 | 0 | |
| Premium Booked as of 12/31/2019 (\$M) | I | 230 | 226 | 170 | 165 | 155 | |
| Estimated Total Premium | J = H+(F×G) | 230.00 | 228.94 | 172.50 | 174.41 | 149.89 | |
| Estimated Premium Asset | K = J – I | 0 | 2.94 | 2.50 | 9.41 | (5.11) | 9.75 |

### Examiner Report

This question tests a candidate's ability to calculate the premium asset on retrospectively rated policies and the statutory accounting treatment of this amount. This question required the candidate to use Excel. The model solution for this question included in this document does not represent the actual model solution. It is for explanatory purposes only. Refer to the Excel solution file for an example of a full credit solution in Excel.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F20FREUQ15*.

There are many different ways that this calculation can be displayed in Excel. The model solution in the Excel file is an example of a full credit solution. The solution shown in this file outlines the calculation from the Excel solution. Amounts are shown in millions of dollars.

Note that as at 12/31/19, Policy Year 2018 is at 24 months of development so a development factor of 1.325 applies to calculate the ultimate value of losses. Applicable development factors for other policy years follows from this (e.g., Policy Year 2017 at 12/31/19 is at 36 months of development).
