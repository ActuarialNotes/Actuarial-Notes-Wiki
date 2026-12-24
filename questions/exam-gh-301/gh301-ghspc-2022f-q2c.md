---
id: "gh301-ghspc-2022f-q2c"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Medicare"
learning_objective: "Healthcare Risk Adjustment"
difficulty: easy
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Medicare
  - Concepts/Health+Risk+Adjustment
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7b0b39f5ec670a3555062119bb0aac0accd7f548875e907208db0e0cd20079b2
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 90-91, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 144-145, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2022f-q2c.md
---

## Part c (3 points)

The projection of a Medicare Advantage plan's risk scores from the base period to the bid contract year includes several factors.

(i) Describe each factor.

(ii) Identify the source of each factor.

### Explanation

- Risk Score Trend accounts for expected changes in the plan's risk score
  - It is applied twice (squared) for the two-year period from the base year to the bid contract year.
  - Improvements in coding accuracy and completeness have been a major driver of risk score trend
  - CMS has determined that nationwide, Medicare Advantage risk scores have trended upward at about 1.4%.
  - A mortality factor may be included because the impact of mortality has a greater impact on a Medicare Advantage population than under 65 population.
  - Source: The risk score trend is developed by the Medicare Advantage Organization (MAO)
- Annual Population Change accounts for expected risk profile of the expected population in the bid projection year.
  - It is applied twice (squared) for the two-year period from the base year to the bid contract year
  - It affects both revenue and claims projections on a PMPM basis, as well as risk score.
  - Source: annual population change is developed by the Medicare Advantage Organization (MAO)
- CMS Normalization Factor accounts for the underlying FFS trend in risk scores and the effect of that trend on average risk score. It is designed to bring the average risk score back to 1.0.
  - Source: Provided by CMS
- CMS Coding Adjustment accounts for coding differences between Medicare Advantage and traditional Medicare FFS.
  - Source: Provided by CMS

### Examiner Report

Most candidates listed factors but did not describe them. Candidates knew the terms normalization factor and coding adjustment, but struggled to clearly articulate what they were.
