---
id: "gi301-giadv-2023s-q7"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Retrospective Premium Reserve"
learning_objective: "Specialized Ratemaking Topics"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Retrospective+Premium+Reserve
  - Concepts/Retrospective+Rating
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6b0b5613c83afe18e045c675a26a2239a0a8b89cf4dca50e9b8cdbea7ee7c446
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2023, Q7, pp. 105-106, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2023, Q7, pp. 131-132, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S23ADVQ7, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S23ADVQ7, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q7.md
---

The premium asset on retrospectively rated polices may be calculated using either of the following methods:

- Fitzgibbon's method
- PDLD method (developed by Teng and Perkins)

In Fitzgibbon's method, a linear function relates retrospective premium to losses incurred. This can be restated as Y = A + Bx where Y is the retrospective adjustment as a percentage of standard premium.

## Part a (1 point)

Describe what each of A, B, and x represent.

### Explanation

A is (Premium with no incurred losses / Standard premium) minus one. B is the slope factor relating premium changes with loss changes. x is the standard loss ratio.

### Examiner Report

This question required the candidate to respond in Excel for part (d). An example of a full credit solution for this part is in the Excel solutions spreadsheet. The solution in this file for part (d) is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S23ADVQ7*.

## Part b (1 point)

Describe how the PDLD method differs from Fitzgibbon's method with respect to the function relating retrospective premium to losses incurred.

### Explanation

The PDLD method assumes the function is a set of line segments of decreasing slope for increasing incurred losses.

## Part c (0.5 points)

Describe the two methods for calculating PDLD ratios.

### Explanation

- Use the retrospective rating parameters to derive them.
- Use historical booked premium and reported loss development to estimate them.

## Part d (1.5 points)

You are given the following information for a company's retrospectively rated policies:

| Retro Adjustment Period | Loss Evaluation Point in Months | Percentage of Loss Emerged Since Prior Evaluation | Selected PDLD Ratio |
|---|---|---|---|
| First | 18 | 68.0% | 1.710 |
| Second | 30 | 19.5% | 0.715 |
| Third | 42 | 9.5% | 0.445 |
| Fourth | 54 | 3.0% | 0.300 |

No losses are reported after the fourth retro adjustment.

You have the following amounts from the company's retrospectively rated policies for policy years 2020 and 2021:

| Policy Year | Premium Booked as of Year-End 2022 | Completed Retro Adjustments as of Year- End 2022 | Expected Loss Emergence after Last Completed Retrospective Adjustment | Premium Booked from Prior Retrospective Adjustment |
|---|---|---|---|---|
| 2020 | 385,800 | 1 | 85,500 | 375,200 |
| 2021 | 371,500 | 0 | 320,100 | 0 |

Calculate the premium asset on retrospectively rated policies as of December 31, 2022 arising from policy years 2020 and 2021 using the PDLD method.

### Explanation

For each PY calculate:

- Cumulative PDLD (CPDLD) ratios as follows: sum (PDLD ratio times PLE) from the next adjustment for the PY to the last adjustment divided by sum of PLE from the next adjustment for the PY to the last
  - For example, the PY 2020 CPDLD ratio = sum (PDLD ratio times PLE) from 2nd to 4th adjustment divided by sum of PLE from 2nd to 4th adjustment.
- Expected future premium = CPDLD ratio times ELE
- Estimated total premium = Premium booked from prior retrospective adjustment plus expected future premium

Premium asset = sum over PYs estimated total premium minus sum over PYs premium booked as of year-end 2022.

### Examiner Report

CPDLD = Cumulative PDLD, PLE = Percentage of Loss Emerged Since Prior

Evaluation, ELE = Expected Loss Emergence after Last Completed Retrospective

Adjustment, PY = Policy Year
