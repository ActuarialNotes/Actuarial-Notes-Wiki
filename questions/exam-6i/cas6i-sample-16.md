---
id: "cas6i-sample-16"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/General+Measurement+Model
  - Concepts/Premium+Allocation+Approach
  - Concepts/Contractual+Service+Margin
  - Concepts/Onerous+Contract
points: 5.25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3de459b489852456ae2a1e36a2c3f1ef6d2eff2f5351b1acbab771e79f58ae06
  sources:
    - "CAS, Exam 6I Sample Exam workbook, question 16, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b)"
    - "EY, Applying IFRS 17, p.189-196, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)"
    - "CAS, IFRS Study Note, p.8-18, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-16.md
---

The following information is available for a group of insurance contracts as of January 1, 2024. Coverage Period is January 1, 2024 to December 31, 2024.

| Premium Received (\$) | 5,000 |
|---|---|
| Acquisition Costs (\$) | 15.0% |
| Expected Loss Ratio | 60.0% |
| Risk Adjustment | 5.0% |
| Reference Curve (Flat) | 1.0% |
| Liquidity Premium | 0.2% |

Losses will be paid at the end of each year, based on the following pattern:

| Year | Payment Pattern |
|---|---|
| 1 | 20% |
| 2 | 40% |
| 3 | 40% |

Assume that there are no other expenses and all acquisition costs are incurred at inception.

## Part a (0.5 points)

Briefly describe 2 criteria for an insurance contract to be eligible for the Premium Allocation Approach (PAA).

### Explanation

IFRS 17 Study Note

RSM / CAS Illustrative Example

Coverage period for each contract in the group is 1 year or less.

Entity reasonably believes that such simplification would produce a measurement of the LRC for the group that would not differ materially from the one that would be produced by applying the GMM.

## Part b (1 point)

Describe 2 differences between the PAA and the General Measurement Model (GMM) methods.

### Explanation

Section 6.1

Under PAA, entity assumes that contracts are not onerous at initial recognition unless facts and circumstances indicate otherwise; under GMM, there is no such assumptions.

Under GMM, acquisition cash flows must be deferred over the coverage period of the contract, under PAA, entity may choose to recognize insurance acquisition cash flows as expenses whenever it incurs those costs.

Under PAA, entity is not required to adjust future cash flows for the time value of money and the effect of financial risk if those cash flows are expected to be paid or received in 1 year or less from the date of claims incurred; under GMM, it is required to reflect the time value of money.

## Part c (2 points)

Using the GMM method, calculate the values for each of the following items as of January 1, 2024.

i. Fulfilment cash flows (FCF)

ii. Contractual service margin (CSM)

iii. Earned profit/loss

### Explanation

|  |  | Number in answers |
|---|---|---|
| i. | Discount rate = 0.01 + 0.002 = | 0.012 |
|  | Expected losses = 5000 \* 60% = | 3,000 |

| Undiscounted cash flows | 1 | 2 | 3 |
|---|---|---|---|
|  | 600 | 1,200 | 1,200 |

| Discounted future cash flows | 593 | 1,172 | 1,158 | 2,922 |
|---|---|---|---|---|

| Risk adjustment = 2922 \* 5% | 146 |
|---|---|
| Fulfilment cash flows = discounted future cash flows + risk adjustment = | 3,069 |

ii.: CSM = Premium Received - Acquisition Cash Flows - FCF = 1,181

iii.: Earned Profit = 0 at initial recognition 0

## Part d (1 point)

Using the GMM method, calculate the values for each of the following items as of January 1, 2025.

i. Fulfilment cash flows (FCF)

ii. Contractual service margin (CSM)

iii. Earned profit/loss

### Explanation

|  |  |  |  |  | Number in answers |
|---|---|---|---|---|---|
| i. | Undiscounted cash flows | 1 | 2 | 3 |  |
|  |  | 600 | 1,200 | 1,200 |  |

| Discounted future cash flows | 1,186 | 1,172 | 2,357 |
|---|---|---|---|

| Risk adjustment = 2357\* 5% | 118 |
|---|---|
| Fulfilment cash flows = discounted future cash flows + risk adjustment = | 2,475 |

ii.: CSM = 0 at the end of coverage period 0

iii.: Earned Profit = Premium - Acquisition Costs - FCF - Paid Claims 1,175

## Part e (0.75 points)

If the expected loss ratio as of January 1, 2024 was set at 90% instead of 60%, calculate the values for each of the following items as of January 1, 2024.

i. Fulfilment cash flows (FCF)

ii. Contractual service margin (CSM)

iii. Earned profit/loss

### Explanation

i.: CSM = 0, since contract is onerous 0

ii.

| Undiscounted cash flows | 1 | 2 | 3 |
|---|---|---|---|
|  | 900 | 1,800 | 1,800 |

| Discounted future cash flows | 889 | 1,758 | 1,737 | 4,384 |
|---|---|---|---|---|

FCF = 4,603

Earned profit = loss component = Premium - Acquisition - FCF: -353

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The labels are swapped: CSM = 0 answers ii and FCF = 4,603 answers i. The earned profit or loss answers iii.
