---
id: "cp321-ghvru-2023s-q2a"
exam: "Exam CP-321"
originally_exam: "Exam GHVRU"
topic: "Policy Value"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Policy+Value
  - Concepts/Long-Term+Care+Insurance
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:56d1bfb195a2bad795e5c84c331fc7166f0595875212a3e64f456cf54811f46d
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 77-77, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 115-115, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q5 and LO3 A5, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2023s-q2a.md
---

You are a valuation actuary for a company selling individual Long-Term Care (LTC) policies. You are given the following information for the LTC block:

| Year (t) | Mortality at Year (t) | Annual Claims |
|---|---|---|
| 0 | 0.0000 | \$0.00 |
| 1 | 0.0113 | \$120.74 |
| 2 | 0.0135 | \$146.38 |
| 3 | 0.0162 | \$168.19 |
| 4 | 0.0194 | \$190.02 |
| 5 | 0.0221 | \$209.85 |

Assume the following:

- Annual lapse rate is 5%
- All claims, deaths, and lapses occur at the end of the year
- Interest rate is 0%
- Net level premiums are paid at the start of the year

## Part a (3 points)

Calculate the reserve per in-force policy for each year, using the prospective method for years 1 and 2, and the retrospective method for years 3 and 4. Show your work.

### Explanation

**Net premium**

| Year | Continuance | Premium of 1 | Claims |
|---|---|---|---|
| 0 | 1.0000 | \$1.00 |  |
| 1 | 0.9393 | \$1.00 | \$120.74 |
| 2 | 0.8803 | \$1.00 | \$146.38 |
| 3 | 0.8227 | \$1.00 | \$168.19 |
| 4 | 0.7664 | \$1.00 | \$190.02 |
| 5 | 0.7120 | | \$209.85 |

Continuance at year t = continuance at year t - 1 × (1 - mortality at year t) × (1 - 5%).

Net premium = \$675.67 / 4.4086 = **\$153.26**

Each reserve below is per in-force policy: every cash flow (claim less net premium, or the reverse) is multiplied by the continuance at its own year and divided by the continuance at the reserve year.

**Prospective method at Year 1**

| EOY | Net Prem | Claim | Cash flow |
|---|---|---|---|
| 1 | \$153.26 | \$0.00 | -\$153.26 |
| 2 | \$153.26 | \$146.38 | -\$6.45 |
| 3 | \$153.26 | \$168.19 | \$13.08 |
| 4 | \$153.26 | \$190.02 | \$29.99 |
| 5 | \$0.00 | \$209.85 | \$159.07 |
| **Reserve** | | | **\$42.43** |

**Prospective method at Year 2**

| EOY | Net Prem | Claim | Cash flow |
|---|---|---|---|
| 2 | \$153.26 | \$0.00 | -\$153.26 |
| 3 | \$153.26 | \$168.19 | \$13.95 |
| 4 | \$153.26 | \$190.02 | \$32.00 |
| 5 | \$0.00 | \$209.85 | \$169.74 |
| **Reserve** | | | **\$62.43** |

**Retrospective method at Year 3**

| EOY | Net Prem | Claim | Cash flow |
|---|---|---|---|
| 0 | \$153.26 | \$0.00 | \$186.29 |
| 1 | \$153.26 | \$120.74 | \$37.13 |
| 2 | \$153.26 | \$146.38 | \$7.36 |
| 3 | \$0.00 | \$168.19 | -\$168.19 |
| **Reserve** | | | **\$62.59** |

**Retrospective method at Year 4**

| EOY | Net Prem | Claim | Cash flow |
|---|---|---|---|
| 0 | \$153.26 | \$0.00 | \$199.98 |
| 1 | \$153.26 | \$120.74 | \$39.86 |
| 2 | \$153.26 | \$146.38 | \$7.90 |
| 3 | \$153.26 | \$168.19 | -\$16.03 |
| 4 | \$0.00 | \$190.02 | -\$190.02 |
| **Reserve** | | | **\$41.69** |

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A5*.

### Examiner Report

Many candidates received no grading points on this one, and few candidates earned full credit. Many candidates were not able to calculate persistency correctly. Not all candidates calculated net premiums correctly. For reserves calculation, if the formula is correct but the calculation was wrong due to wrong persistency in previous step, we gave partial credit.
