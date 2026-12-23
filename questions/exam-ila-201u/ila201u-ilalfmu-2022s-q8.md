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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7714fcf56f0b20f60231ac8c801ab3e76d94d8b2c64a9b91cb32382b1d69669b
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 110-111, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 162-166, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
    - "NAIC, Valuation Manual, 2022 Edition, VM-20 Section 6 (pp. 20-21 to 20-26) and VM-21 Sections 6 and 12 (pp. 21-30 to 21-39, 21-76 and 21-77), sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf"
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

> [!note] Editor's note
> In the Step 3 example, $840{,}000 \times 8{,}780 / 54{,}484$ is 135,365, as in the table, not 133,365. Two steps also differ from VM-21. In Step 4, the allocated amount is added to the cash value, as the table does: $292{,}658 + 135{,}365 = 428{,}023$ for policy 2, not to the standard projection amount. In Step 3, VM-21 (section 12) allocates only the part of the aggregate reserve above the total cash value, not the whole of it. The cash values here add to 1,314,709, which is already more than 840,000, so there would be nothing to allocate.

### Examiner Report

Candidates generally did well on this part of the question. Common mistakes included neglecting to calculate the allocation factor base; incorrectly applying the block level CTE; and forgetting to add the Standard Scenario to the Allocated CTE.
