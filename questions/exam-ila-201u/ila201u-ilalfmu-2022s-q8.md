---
id: "ila201u-ilalfmu-2022s-q8"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Principles-Based+Reserving
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a6926bc67a7d60696d6e3ac0f55bc19c60caf607286e7d31b24be0a6db8ccdf2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2022s-q8.md
---

## Part a (4 points)

Critique the following statements with respect to VM-21:

A. Annuity contracts with an in-the-money GMWB rider have a higher likelihood to surrender for cash value and thus are projected to have an increased lapse rate.

B. Products within the scope of VM-21 include products such as variable deferred annuity contracts with a GMxB, variable immediate annuity without a GMxB, and a separate account product that guarantees an index without a GMxB.

C. If the Alternative Method is elected for variable deferred annuity contracts with a GMxB feature, the CTE amount should be floored at the aggregated cash surrender value.

D. The projection of accumulated deficiencies should include all the expected cash flows for the entire group of contracts, such as hedging and federal income tax.

E. For general account asset projections, the forward interest rates implied by the swap curve in effect as of the valuation date could be used without adjustments to reflect the current market expectations about the future interest rates.

### Explanation

A. This is not true. An annuity contract that is in-the-money is less likely to surrender for cash value and thus has a decreased lapse rate. The decrease lapse rate is due to the benefit having value greater than the account value available to the customer.

B. This is not true. The separate account index product without a GMxB is not in scope. Both the variable deferred annuity contracts with a GMxB, and variable immediate annuity without a GMxB are in scope of VM-21.

C. This is not true. The Alternative Methodology is only for variable deferred annuity contracts that contain either no guaranteed benefits or only GMDB's. The CTE amount for the group of contracts to which the Alternative Methodology is applied cannot be less than the aggregate cash surrender value of those contracts.

D. This is not true. Federal income tax should be excluded, however all other cash flows (e.g. hedging) should be included.

E. This is not true. An amount should be deducted to reflect the current market expectations for future interest rates.

### Examiner Report

This question tested the candidates' understanding of VM-21 and how to appropriately calculate a VM-21 reserve.

This part of the question required the candidate to critique statements regarding VM-21. Credit was not awarded for simply restating a statement correctly or only identifying the statement as false. An explanation was required in order to demonstrate an understanding of the topic. Candidates generally struggled with demonstrating sufficient knowledge and only received partial credit. Full credit was not received if the candidate did not clearly address the validity of the statement.

Common omissions included not stating the GMWB rider has a higher value than the cash value in statement A; not realizing that a variable immediate annuity without a GMxB is within scope of VM-21 in statement B; not stating that the Alternative Method only applies for variable deferred annuity contracts without a GMxB feature other than a GMDB in statement C; and not explicitly stating that an adjustment would be needed to reflect current market expectations in statement E. Candidates generally received full credit on statement D.

Candidates who stated part of a statement was true and part was false were awarded credit as long as explanations were valid and the full statement was evaluated.

## Part b (3 points)

GVB Company has a small block of variable deferred annuities. The total CTE is 840,000. The table below includes the available information for each policy.

| Policy ID | Standard projection amount | Cash value |
|---|---|---|
| 1 | 26,582 | 26,850 |
| 2 | 301,438 | 292,658 |
| 3 | 160,681 | 159,090 |
| 4 | 742,727 | 707,359 |
| 5 | 91,148 | 82,862 |
| 6 | 46,349 | 45,890 |

Calculate the VM-21 reserve for each policy.

### Explanation

| Policy ID | Standard Scenario | Cash Value | Block Level CTE | Step 1 Allocation Factor Base | Step 2 Allocation Factor | Step 3 CTE Allocated | Step 4 Reserve |
|---|---|---|---|---|---|---|---|
| 1 | 26,582 | 26,850 | 840,000 | - | 0% | - | 26,850 |
| 2 | 301,438 | 292,658 | 840,000 | 8,780 | 16% | 135,365 | 428,023 |
| 3 | 160,681 | 159,090 | 840,000 | 1,591 | 3% | 24,529 | 183,619 |
| 4 | 742,727 | 707,359 | 840,000 | 35,368 | 65% | 545,282 | 1,252,641 |
| 5 | 91,148 | 82,862 | 840,000 | 8,286 | 15% | 127,748 | 210,610 |
| 6 | 46,349 | 45,890 | 840,000 | 459 | 1% | 7,077 | 52,967 |

Step 1: Calculate the allocation base factor as the difference the amount the standard reserve is greater than the cash value

Example: Policy ID 2: Greater of 0 or 301,438-292,658 = 8,780

Step 2: Calculate the Allocation Factor as the policy level allocation factor base divided by the sum of the block level allocation base:

Example: Policy ID 2: 8,780 / (Sum of the total in Step 1) = 16%

Step 3: Allocate the CTE by multiplying the allocation factor by the block level CTE

Example: Policy ID 2: 840,000 X 16% = 133,365

Step 4: Reserve is the greater of CTE Allocated + Standard Scenario, or the Cash Value

Example: Policy ID 2: Greater of 292,658 or 135,365 + 301,438 = 428,023

### Examiner Report

Candidates generally did well on this part of the question. Common mistakes included neglecting to calculate the allocation factor base; incorrectly applying the block level CTE; and forgetting to add the Standard Scenario to the Allocated CTE.
