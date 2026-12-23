---
id: "gh301-ghspc-2022f-q3"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Actuarially Adjusted Historical Control Methodology"
learning_objective: "Disease Management"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Actuarially+Adjusted+Historical+Control+Methodology
  - Concepts/Return+on+Investment
  - Concepts/Medical+Cost+Trend
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7100c2118015e89bc3bd6de00a4e54b95fa8a01c15c53c70b7b7eca25553b73e
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 65-66, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 102-104, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO2 Q10 and A10, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2022f-q3.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx), tab *LO2 Q10*.

## Part a (1 point)

Explain features of the actuarially-adjusted historical control methodology for evaluating care management outcomes.

### Explanation

- Objective criteria are used to assign members to index and intervention populations. The populations don't have to be the same in each period (open group method).
- An appropriate trend derived from an index group is applied to evaluate the intervention group.
- Baseline period costs for the intervention group are multiplied by the trend from the index group. This is compared to intervention period costs for the intervention group and the difference between the two is considered savings due to the program.
- Baseline period does not have to be adjacent to intervention period.
- It is important to consider the change in risk mix between baseline and intervention periods. For example, risk adjustment factors could be applied.

### Examiner Report

Candidates generally scored well on this part of the question. Additional responses from the source material that are not shown in the model solution were also accepted for credit.

## Part b (6 points)

A health plan operates a care management program that has the goal of reducing the total cost of care for its members with diabetes or COPD. The accompanying Excel file contains data on the program. You are also given the following information about the program:

- The program has been in place for one full calendar year
- Program cost is \$50 per engaged member per month
- Expected gross return on investment (ROI) is 2:1
- Members with diabetes or COPD have been enrolled in the program since Year 1 and for the entirety of the time they have been a member of the health plan.

(i) (5 points) Calculate the per member per month (PMPM) gross savings and ROI for the first year of the program. Show your work.

(ii) (1 point) Recommend whether the program should be continued. Justify your response.

### Explanation

Calculate the before and after claims and membermonths of the baseline cohort by summing up all baseline member data.

| Pre Total Spend | Pre MM | Post Total Spend | Post MM |
|---|---|---|---|
| \$3,884,647 | 1,630 | \$4,433,881 | 1,671 |

Calculate the PMPM of the population.

Pre PMPM: \$3,884,647 / 1,630 = \$2,383

Post PMPM: \$4,433,881 / 1,671 = \$2,653

Calculate the trend factor: \$2,653 / \$2,383 = 11.34%

Calculate the before and after claims and membermonths of the cohorts with COPD and/or diabetes, assigning each member in the cohort they are in at the time, and allow for switching between periods.

| Chronic Conditions | Pre Total Spend | Pre MM | Post Total Spend | Post MM |
|---|---|---|---|---|
| Diabetes | \$1,107,662 | 429 | \$1,156,102 | 337 |
| COPD | \$1,773,055 | 559 | \$1,449,064 | 405 |
| Diabetes & COPD | \$2,380,265 | 673 | \$3,211,365 | 966 |

Calculate the before and after PMPMs for the three cohorts.

| Chronic Conditions | Pre PMPM | Post PMPM |
|---|---|---|
| Diabetes | \$2,582 | \$3,431 |
| COPD | \$3,172 | \$3,578 |
| Diabetes & COPD | \$3,537 | \$3,324 |

Calculate the PMPM in aggregate for the before period, re-weighted with year 1 enrollment.

Rewieghted Before PMPM = (\$2,582 x 337 + \$3,172 x 405 + \$3,537 x 966) / (337 + 405 + 966) = \$3,261.86

Calculate the PMPM in aggregate for the after period.

After PMPM = (\$3,431 x 337 + \$3,578 x 405 + \$3,324 x 966) / (337 + 405 + 966) = \$3,405.46

Calculate the savings.

Savings = \$3,261.86 x (1.1134) - \$3,405.46 = \$226.23

Calculate an ROI for the program.

ROI = \$226.23 / \$50 = 4.52:1 ROI

The program should be continued, as it is generating positive savings. Furthermore, the ROI exceeds the 2:1 target. This is only the first year of the program, so peformance may improve in future years.

### Examiner Report

Most candidates failed to re-weight by the year 1 chronic enrollment mix, leading to an incorrect calculated ROI of 242%. Very few candidates received full credit for this section.
