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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e23b121ebec60bbae114852b96485e17653b9bba502710120ab405ab2ef5f418
  sources: []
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

From the SOA's solutions workbook, tab *LO3 A5*:

| Year | Cont. table | Prem | Claims |
|---|---|---|---|
| 0 | 1 | \$1.00 |  |
| 1 | 0.939265 | \$1.00 | \$120.74 |
| 2 | 0.8802556764 | \$1.00 | \$146.38 |
| 3 | 0.8226957577 | \$1.00 | \$168.19 |
| 4 | 0.766398687 | \$1.00 | \$190.02 |
| 5 | 0.7119882122 |  | \$209.85 |

APV · \$4.41 · \$675.67

NP: \$153.26

Contract reserves -- Inforce basis (survivors method)

Prospective method at Year 1

|  |  |  |  | Retrospective method at Year 3 |  |  |  |
|---|---|---|---|---|---|---|---|
|  |  |  | Reserve |  |  |  | Reserve |
| EOY | Net Prem | Claim | Cash flow | EOY | Net Prem | Claim | Cash flow |
| 0 |  |  |  | 0 | \$153.26 | \$0.00 | \$186.29 |
| 1 | \$153.26 | \$0.00 | -\$153.26 | 1 | \$153.26 | \$120.74 | \$37.13 |
| 2 | \$153.26 | \$146.38 | -\$6.45 | 2 | \$153.26 | \$146.38 | \$7.36 |
| 3 | \$153.26 | \$168.19 | \$13.08 | 3 | \$0.00 | \$168.19 | -\$168.19 |
| 4 | \$153.26 | \$190.02 | \$29.99 | 4 |  |  |  |
| 5 | 0 | \$209.85 | \$159.07 | 5 |  |  |  |
|  |  |  | \$42.43 |  |  |  |  |

\$62.59

Prospective method at Year 2

|  |  |  |  | Retrospective method at Year 3 |  |  |  |
|---|---|---|---|---|---|---|---|
|  |  |  | Reserve |  |  |  | Reserve |
| EOY | Net Prem | Claim | Cash flow | EOY | Net Prem | Claim | Cash flow |
| 0 |  |  |  | 0 | \$153.26 | \$0.00 | \$199.98 |
| 1 |  |  |  | 1 | \$153.26 | \$120.74 | \$39.86 |
| 2 | \$153.26 | \$0.00 | -\$153.26 | 2 | \$153.26 | \$146.38 | \$7.90 |
| 3 | \$153.26 | \$168.19 | \$13.95 | 3 | \$153.26 | \$168.19 | -\$16.03 |
| 4 | \$153.26 | \$190.02 | \$32.00 | 4 | 0 | \$190.02 | -\$190.02 |
| 5 | 0 | \$209.85 | \$169.74 | 5 |  |  |  |
|  |  |  | \$62.43 |  |  |  |  |

\$41.69

### Examiner Report

Many candidates received no grading points on this one, and few candidates earned full credit. Many candidates were not able to calculate persistency correctly. Not all candidates calculated net premiums correctly. For reserves calculation, if the formula is correct but the calculation was wrong due to wrong persistency in previous step, we gave partial credit.
