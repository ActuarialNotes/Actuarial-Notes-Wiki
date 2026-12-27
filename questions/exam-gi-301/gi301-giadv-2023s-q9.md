---
id: "gi301-giadv-2023s-q9"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Transfer Testing"
learning_objective: "Reinsurance"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Risk+Transfer+Testing
  - Concepts/Reinsurance
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d812aab22c2744e616be418a9fd024381fcc100018249da69bea90b5be2ce2ec
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2023, Q9, pp. 143-144, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2023, Q9, pp. 186-187, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S23ADVQ9, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S23ADVQ9, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q9.md
---

You are given the following information regarding a reinsurance contract:

- It applies to claims incurred in 2023 for all lines of business combined.
- It is an aggregate excess of loss contract for the layer 100 million excess of 150 million.
- Ceded premium is 48 million, paid on January 1, 2023.
- Cedant's loss participation is 65%.
- Reinsurance payments and the cedant's loss participation payment occur on July 1, 2026.

The aggregate distribution of claims incurred in 2023 is estimated as follows:

| Probability of Result | Incurred in Millions |
|---|---|
| 55.0% | 65.5 |
| 12.0% | 87.6 |
| 7.5% | 108.0 |
| 5.5% | 123.6 |
| 5.0% | 139.3 |
| 2.5% | 150.0 |
| 2.5% | 165.6 |
| 2.0% | 175.8 |
| 2.0% | 202.6 |
| 1.5% | 225.4 |
| 1.5% | 253.7 |
| 1.0% | 270.1 |
| 1.0% | 286.5 |
| 0.5% | 304.5 |
| 0.5% | 345.5 |

- Most of the claims from this business are expected to be paid in 2023 and all will be paid before the end of 2025.
- The annual after-tax investment yield is 4.0% at inception of the reinsurance contract.

## Part a (1 point)

Explain why the risk transfer in this reinsurance contract would not be categorized as "reasonably self-evident" to permit reinsurance accounting.

### Explanation

Aggregate excess of loss reinsurance is not one of the types of insurance usually categorized as reasonably self-evident. Furthermore, this contract has characteristics that limit risk transfer such as dictating the timing of payments at a specific date in a lump sum.

### Examiner Report

This question required the candidate to respond in Excel for parts (b) and (c). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The solution in this file for parts (b) and (c) is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S23ADVQ9*.

The model solution is an example of a full credit solution.

## Part b (2.5 points)

Determine whether or not this reinsurance contract transfers sufficient risk to permit reinsurance accounting using the Expected Reinsurer Deficit (ERD) test with a threshold of 1%.

### Explanation

For each claim amount:

- Reinsurance before loss participation = minimum of [100M and maximum of (0 and (claim amount – 150M))]
- Cedant's loss participation = 65% × maximum of (0 and (reinsurance before loss participation – 48M))
- Reinsurance after loss participation = reinsurance before loss participation - cedant's loss participation
- Reinsurer's net economic loss = maximum of [0 and -1× (48M - reinsurance after loss participation × ($1.04^{-3.5}$))]

p = probability of reinsurer having a net economic loss = 6%

T = average reinsurer net economic loss when one occurs = sum of probability ×

reinsurer's net economic loss ÷ p = 7.83M

P = 48M

ERD = p × T ÷ P = 6% × 7.83M ÷ 48M = 0.98%

The ERD is less than the threshold of 1% so it fails the risk transfer test. It does not transfer sufficient risk to permit reinsurance accounting.

### Examiner Report

M = Million

## Part c (0.5 points)

Reinsurance accounting may be applicable even if the risk transfer in this reinsurance contract is not categorized as "reasonably self-evident" and the contract does not meet the conditions for risk transfer from a quantitative test.

Describe when this may apply.

### Explanation

This can apply when the reinsurer has assumed substantially all risk from the cedant.

### Examiner Report

The model solution is an example of a full credit solution.
