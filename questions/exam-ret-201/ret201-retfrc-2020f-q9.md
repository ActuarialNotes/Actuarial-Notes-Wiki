---
id: "ret201-retfrc-2020f-q9"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Experience Study"
learning_objective: "Actuarial Assumptions"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Mortality
  - Concepts/Actuarial+Assumptions
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e272e50a6670479eddce5917fc78a544bec058f760cb791786359c1c5a336294
  sources:
    - "Exam RET 201 curated past exam questions, pp. 33-34, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 54-55, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2020f-q9.md
---

You have been provided mortality experience study results for a final average pay defined benefit pension plan. A summary of the experience study results, with expected deaths based on CPM2014Priv is provided below:

| Age groups | Number of lives | Benefit Amount (\$) | Actual Deaths (lives) | Actual Deaths (\$ benefit amount) | Expected Deaths (lives) | Expected Deaths (\$ benefit amount) |
|---|---|---|---|---|---|---|
| &lt;50 | 26 | 829,878 | 0 | 0 | 0 | 2,052 |
| 50-59 | 3,295 | 110,407,713 | 43 | 1,076,040 | 15 | 491,213 |
| 60-69 | 4,253 | 108,919,379 | 84 | 1,362,101 | 35 | 879,925 |
| 70-79 | 1,909 | 30,829,784 | 92 | 913,535 | 38 | 585,224 |
| 79+ | 489 | 4,964,710 | 49 | 156,172 | 34 | 319,430 |
| Total | 9,972 | 255,951,463 | 268 | 3,507,847 | 122 | 2,277,844 |

## Part a (3 points)

Assess the appropriateness of using amounts- versus counts-weighted results.

### Explanation

The actual/expected ratio for benefits vs counts differ significantly based on this experience study, reflecting the benefits are not homogenously distributed. Count and benefit weighted results will differ significantly.

Pension liabilities are amounts-weighted (i.e., individuals with higher benefit amounts contribute more to the pension liability than those with lower benefit amounts, all else being equal).

Benefit amounts are often a predictor of mortality rates. Therefore, amount weighted results will be more accurate to the degree that the distribution of amounts is similar in the future.

The standard mortality valuation tables are generally developed using amounts-weighting. So, if the experience study does not use amounts-weighting, there may be inconsistencies in the development of the appropriate adjustment. Count weighted results might be appropriate for flat dollar benefit formulas, or plans with homogenous characteristics. However, this pension plan is a final average plan so a benefit weighted approach is appropriate.

Experience study performed on an amounts basis generally requires more exposures to achieve full credibility than a study based on number of lives. Therefore, a counts based study might offer better credibility.

### Examiner Report

Candidates answered this question well. In part a) many candidates did not mention credibility considerations of using amounts vs count weighted experience data and lost marks. In part b) most candidates correctly identified adjustments required to the standard mortality table. Although only a few candidates identified other adjustments that might be required such as size adjustments, industry, credibility etc.

## Part b (3 points)

You are provided the following charts based on the experience study:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q9-1.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q9-2.png)

Recommend adjustments to the standard mortality table based on the experience study.

### Explanation

The shape of the standard table is a good approximation of the shape of actual experience for earlier ages (where most of the actual experience is). Therefore, a scaling adjustment to the standard table is recommended.

The actual mortality is higher for ages prior to 75, therefore an upward adjustment to the standard mortality table is recommended. Based on the credibility criteria (full/partial), a credibility factor will be applied to actual/expected ratio in calculating a standard mortality table multiplier.

Size adjustments: A size adjustment might be appropriate if the pension plans benefit distribution varies significantly from the industry distribution Adjustments by Sub-groups: Adjustments might also be required based on sub-groups such as Male/Female, White collar/Blue collar, Industry, public/private sector, and other socio-economic indicators

Adjustments by age-groups. Any such adjustments should consider credibility per age group and smoothing adjustments.
