---
id: "cas6i-sample-39"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Liability+for+Remaining+Coverage
  - Concepts/Insurance+Finance+Income+or+Expenses
points: 2.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e90af88a0d4e444f2fd0efa5d8fe996b1dd9c1a783ab260cbd878a9ca5730ea7
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 13, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.20-22, 29-30, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-39.md
---

An insurer is preparing financial statements under IFRS 17 as at December 31, 2023.

The following information is available for a group of residential policies.

- The undiscounted best estimate of the unpaid claims and expenses is: 750,000

- Claims and expense payments are assumed to occur in the middle of each year

The accident year payment pattern and discount curve to be used as at year-end 2023 are as follow:

| Year | 2024 | 2025 | 2026 |
|---|---|---|---|
| Incremental payment pattern | 65% | 25% | 10% |

Discount curve information

| Maturity (Years) | 0.5 | 1.5 | 2.5 |
|---|---|---|---|
| Discount curve | 4.00% | 4.20% | 4.60% |

## Part a (0.5 points)

Briefly describe the a priori assumption about future discount rates used to unwind discount under the following methods:

i. Constant yield curve method

ii. Spot rates method

### Explanation

CIA Discount Rates p.28-29

i) Using the same discount curve at the beginning and end of the period. It corresponds to the a priori assumption that the discount curve will remain the same at the end of the period.

ii) Using an end of period discount curve that is equal to the beginning discount curve shifted by one period.

## Part b (1.5 points)

Calculate the unwinding of discount on the Liability for Incurred Claims (LIC) during the year 2024 for accident years 2023 and prior under both methods listed in a. above.

### Explanation

CIA Discount Rates p.28-29

| Timing | 0.5 | 1.5 | 2.5 | Total |
|---|---|---|---|---|
| Cash flows | 487,500 | 187,500 | 75,000 | 750,000 |
| Disc curve | 4.00% | 4.20% | 4.60% |  |
| PV cash flows | 478,033 | 176,279 | 67,024 | 721,336 |

1) Constant yield curve method:

| End of year PV cash flows | 487,500 | 183,859 | 70,511 | 741,870 |
|---|---|---|---|---|

Unwinding: 20,534

2) Unwinding using spot rates:

| Unwinding | 9,467 | 7,404 | 3,083 |
|---|---|---|---|
| or |  |  |  |
| Unwinding | 9,467 | 11,221 | 7,976 |
| Total | 19,954 |  |  |

## Part c (0.5 points)

Briefly describe the criteria used to assess the liquidity of the Liability for Remaining Coverage (LRC) associated with the following types of contracts:

i. Standard P&C insurance contracts issued

ii. Standard P&C reinsurance contracts held

### Explanation

CIA Discount Rates p.21-22

i) Insurance contract issued : Ability of policyholder to cancel policy before expiry date and to receive value without significant exit costs.

ii) Reinsurance contract held : the liquidity of the LRC is evaluated on the basis of the ability of the purchaser of the reinsurance to cancel the reinsurance contract before its expiry date and to receive value./Treaty-specific cancellation provisions are considered for the purposes of assessing liquidity
