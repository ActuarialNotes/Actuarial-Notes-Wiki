---
id: "gh301-ghspc-2021f-q3"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Actuarially Adjusted Historical Control Methodology"
learning_objective: "Disease Management"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Actuarially+Adjusted+Historical+Control+Methodology
  - Concepts/Return+on+Investment
  - Concepts/Utilization
  - Concepts/Study+Design
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e76a819859a533745395260e3403b3abb1d439c35d12982584d4912ae5c13c7
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 59-60, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 92-94, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO2 Q5 and A5, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2021f-q3.md
---

## Part a (1 point)

Define exposure in a disease management (DM) environment.

### Explanation

Exposure in a Disease Management environment can mean two things:

1) Whether the individual is "exposed to" or a member of a group selected for intervention or a program.

2) For measurement calculations, it relates to the denominator in actuarial calculations. It refers to the entire group eligible for an intervention or included in a study. A member is considered an exposure regardless of whether they are actively engaged in the program.

### Examiner Report

Candidates received credit for including either of the definitions listed below. Candidates did not receive credit for listing items that related to exposure without attempting to define the term.

## Part b (1 point)

Verify the accuracy of the following statements. Justify your answer.

(i) The actuarially-adjusted historical control methodology is a cohort study.

(ii) Excluding newly-identified members in an actuarially-adjusted historical control methodology is recommended.

### Explanation

(i) False – The actuarially-adjusted historical control methodology is not a cohort study because the methodology does not follow a population identified in the baseline period through to the end of the intervention period, but rather two populations in two periods, identified according to the same criteria.

(ii) True – It is recommended to exclude newly-identified members to avoid regression to the mean in the newly-identified chronic population.

### Examiner Report

On part i) candidates often understood that the actuarially-adjusted historical control methodology is comparing two sets of populations that are not identical. Candidates often mistook this for an "open cohort" but then described that this group was not the same population. Partial credit was awarded in this case.

On part ii) many candidates did not recognize that removing new members from an actuarially-adjusted historical control methodology is recommended.

## Part c (3 points)

You are provided with the following information from a DM vendor for a health plan:

- Assumed utilization trend for the period is 5%
- Cost for the DM program is \$3 per member per month
- Vendor asserts that the DM program achieves a pre-tax hurdle rate of 150%

| | Baseline Period | Measurement Period |
|---|---|---|
| Average Total Member Population | 100,000 | 125,000 |
| Chronic Member Months | 300,000 | 375,000 |
| Chronic Population Inpatient Admissions | 20,000 | 25,000 |
| Average Cost Per Member Per Year | \$8,350 | \$8,350 |

Critique the vendor's assertion. Show your work.

### Explanation

Baseline Admissions/1000 x Utilization Trend = 20,000 / ((300,000 / 1,000) / 12) = 800 \* 1.05 = 840

Actual Admissions/1000 = 25,000 / ((375,000 / 1,000) / 12) = 800

Difference of Trended Baseline Admissions/1000 and Actual Admissions/1000 Equals Reduced Admissions/1000 = 840 – 800 = 40

Actual Member Years/1000 in Intervention Period = 375,000 / 12,000 = 31.25

Product of Reduced Admissions/1000 and Actual Member Years/1000 in Intervention Period Equals Total Reduced Admissions = 40 \* 31.25 = 1,250

Multiplied by Trended Unit Cost per Admission Equals Total Savings due to Averted Admissions = 1,250 \* \$8,350 = \$10,437,500

Total Cost = 125,000 \* \$3 \* 12 = \$4,500,000

Gross ROI = \$10,437,500 / \$4,500,000 = 2.3

The vendor's assertion is not correct. A hurlde rate of 150% implies a gross ROI of 2.5. The Gross ROI of 2.3 does not exceed the value of 2.5.

### Examiner Report

Many candidates performed well on this part of the question. Candidates that calculated the correct ROI received full credit for the calculation portion of this question. While \$8,350 was intended to be the cost per admission, credit was awarded for other assumed or calculated values. Some candidates did not take a stance on the vendor's assertion and did not understand the difference between gross ROI and a hurdle rate.
