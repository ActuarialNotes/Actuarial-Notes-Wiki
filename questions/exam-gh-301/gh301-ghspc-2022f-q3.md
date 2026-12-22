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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ecf5449664d95beda99022dd804e46b697e5402065ec0cbdcdac255fca2d8acc
  sources: []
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

Calculate the before and after claims and membermonths of the baseline cohort by summing up all

baseline member data.

| Pre Total Spend | Pre MM | Post Total Spend | Post MM |
|---|---|---|---|
| \$3,884,647 | 1,630 | \$4,433,881 | 1,671 |

Calculate the PMPM of the population.

Pre PMPM: \$3,884,647 / 1,630 = \$2,383

Post PMPM: \$4,433,881 / 1,671 = \$2,653

Calculate the trend factor: \$2,653 / \$2,383 = 11.34%

Calculate the before and after claims and membermonths of the cohorts with COPD and/or diabetes,

assigning each member in the cohort they are in at the time, and allow for switching between periods.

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

Calculate the PMPM in aggregate for the before period, re-weighted with year 1 enrollment. Rewieghted Before PMPM = (\$2,582 x 337 + \$3,172 x 405 + \$3,537 x 966) / (337 + 405 + 966) =

\$3,261.86

Calculate the PMPM in aggregate for the after period.

After PMPM = (\$3,431 x 337 + \$3,578 x 405 + \$3,324 x 966) / (337 + 405 + 966) = \$3,405.46

Calculate the savings.

Savings = \$3,261.86 x (1.1134) - \$3,405.46 = \$226.23

Calculate an ROI for the program.

ROI = \$226.23 / \$50 = 4.52:1 ROI

The program should be continued, as it is generating positive savings. Furthermore, the ROI exceeds

the 2:1 target. This is only the first year of the program, so peformance may improve in future years.

### Examiner Report

Most candidates failed to re-weight by the year 1 chronic enrollment mix, leading to an incorrect calculated ROI of 242%. Very few candidates received full credit for this section.
