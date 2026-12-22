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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ef5eb40fd386f417c47dc945d467848640b31263072a82edb73bcee71a3a3251
  sources: []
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
