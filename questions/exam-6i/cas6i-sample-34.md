---
id: "cas6i-sample-34"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Premium+Allocation+Approach
  - Concepts/Level+of+Aggregation
  - Concepts/Onerous+Contract
points: 3.75
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c56ee7b934bef26574ff92e8058de1522aef98d6729e943d6975e856a4b4a09b
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 8, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on PAA eligibility, June 2022, p.18-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33)"
    - "CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)"
    - "EY, Applying IFRS 17, p.71-77, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-34.md
---

A federally regulated property and casualty insurance company selects the following thresholds for the premium allocation approach (PAA) eligibility:

1. The annual insurance revenue for the group must be less than or equal to (≤) 3% of the annual insurance revenue for the entity or;

2. The dollar difference between the PAA and the general measurement approach (GMA) must be less than or equal to (≤) 2% of annual insurance revenue of the group of contracts.

| Group of Contracts | Annual Insurance Revenue (\$ million) | Contract Coverage Period (Months) | PAA Estimate of Liability for Remaining Coverage (LRC) (\$ million) | GMA Estimate of Liability for Remaining Coverage (LRC) (\$ million) | Group of contracts is onerous? | Line of Business\* |
|---|---|---|---|---|---|---|
| \#1 | 10 | 12 | 5.00 | 4.00 | No | Auto |
| \#2 | 20 | 18 | 7.50 | 6.00 | No | Property (\$2m) & Auto (\$18m) |
| \#3 | 6 | 24 | 3.00 | 2.95 | No | Property (\$5.8m) & Auto (\$0.2m) |
| \#4 | 1 | 24 | 1.00 | 0.50 | No | Property |
| \#5 | 6 | 24 | 1.50 | -0.30 | Yes | Property |
| \#6 | 2 | 12 | 0.50 | 0.40 | No | Surety |

\*Amounts in parentheses corresponds to annual insurance revenue

## Part a (2 points)

Justify whether contracts #1, #2, #3, and #4 are eligible for PAA.

### Explanation

CIA_PAA p.19

- Give 0.25 for each good answer eligibility assessment.
- Give 0.25 if student justify #1 with coverage period below 1 year.

\#1

Since Coverage period of 12 months.

Eligible for PAA.

\#2

Coverage period over 1 year.

| PAA estimate of LRC | 7.50 |
|---|---|
| GMA estimate of LRC | 6.00 |
| Threshold #2 | 8% |

- Above the threshold. Not eligible for PAA

\#3

Coverage period over 1 year.

| PAA estimate of LRC | 3.00 |
|---|---|
| GMA estimate of LRC | 2.95 |
| Threshold #2 | 0.8% |

- Below the threshold. Eligible for PAA

\#4

Threshold #1: 2.2%

- Below or equal to threshold. Eligible for PAA

## Part b (1.75 points)

Combine contract groups #1 to #6 into the fewest possible number of appropriate groupings under IFRS 17 and fully justify your groupings.

### Explanation

CIA IFRS 17 Ins. Contracts pg. 104-106

Group #1: combine old Group #1 & #2 into new group #1

Group #1 and #2 have similar risks since #2 is mostly Auto => Combine

Group #1 and #2 do not have coverage difference of more than one year => Combine

Group #1 and #2 are both non-onerous contracts => Combine

Group #2: Combine old group #3 & #5 into new Group #2

Group #3 and #5 have similar risks since #3 is mostly Property => combine

Group #3 and #5 are both non-onerous contracts => Combine

Can not combine group #4 with any other property groups since it's onerous

Can not combine Group #6 with other LOB since underlying risk is different

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The answer combines groups #3 and #5 as "both non-onerous", but the question says #5 is onerous and #4 isn't. By the question's own data, #3 and #4 can be combined, and #5 stands alone.
