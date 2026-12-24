---
id: "gh301-ghspc-2020f-q6cd"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Medicaid"
learning_objective: "Healthcare Risk Adjustment"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Medicaid
  - Concepts/Health+Risk+Adjustment
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:83b52c0d5595f58cad329c18102e4155c8aa5bf0af4cf7792e4bb01009e3460c
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 84-85, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 135-137, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO3 Q3 and A3, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2020f-q6cd.md
---

## Part c (1 point)

Explain why the Arizona Medicaid risk adjustment methodology for Temporary Assistance for Needy Families (TANF) is applicable to newborns but not applicable to other cohorts.

### Explanation

- The methodology for other groups is a prospective methodology (based on prior year claims). Newborns have no prior year claims.
- The methodology for newborns was changed to a retrospective (concurrent) methodology.
- The claims of the prior cohort of newborns in the experience period are used to project newborn experience in the rating period.
- This approach assumes that while the specific newborns in any health plan will change from the experience period to the rating period, health plans attract newborns with a consistent health status mix over time.

### Examiner Report

Most candidates got the first point and some could elaborate for a more full explanation.

## Part d (3 points)

The following information is given for a Managed Care Organization (MCO) in the Arizona Medicaid program for the contract year ending 2017:

| Cohort | Cohort Weight | Condition Episode Risk Group (ERG) Factor | Age/ Sex Factor |
|---|---|---|---|
| Long Cohort | 0.8 | 0.36 | 0.4 |
| Short Cohort | 0.2 | N/A | 0.36 |

- Weighted Condition Factor for all MCOs in Arizona is 0.3652.

(i) Describe how enrollment is determined for the Long Cohort.

(ii) Calculate the Relative Risk Score for the MCO. Show your work.

(iii) Explain how the risk adjustment factor is applied to the base capitation rates to develop the adjusted capitation rates.

### Explanation

(i)

- The long cohort consists of those members who have at least 6 months of eligibility during the experience period
- If a member has a break in coverage during the experience period, months before and after the break are counted.

(ii)

- Relative Health Factor:
  - 0.3600/0.4000 = 0.9000
- Imputed Condition Factor (Short Cohort):
  - 0.9000 x 0.3600 = 0.324
- Weighted Condition Factor (Short Cohort):
  - 0.5 x 0.3240 + 0.5 x 0.3600 = 0.3420
- Total Average Risk Score for the Health Plan:
  - 0.8 x 0.36 + 0.2 x 0.342 = 0.3564
- Relative Risk Score:
  - 0.3564/0.3652 = 0.9759

(iii)

- The risk adjustment factor is applied to the actual base capitations after bid admin, risk contingency margin, and premium tax elements have been backed out of the actual base capitation rates. These items are added back after the risk adjustment factor is applied.
