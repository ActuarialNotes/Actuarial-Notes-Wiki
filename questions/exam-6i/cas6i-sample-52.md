---
id: "cas6i-sample-52"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Premium+Allocation+Approach
  - Concepts/Level+of+Aggregation
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:16e9909f2fd72e3961e2eb374944995e0624d6b6cee58281bccd6525831f7f15
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 26, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on PAA eligibility, June 2022, p.19-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33)"
    - "CAS, IFRS Study Note, p.8-10, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf (sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d)"
    - "CIA comparison of IFRS 17 with CIA standards, June 2022, p.13-14, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educatitional_Note_Comparision_of_IFRS_17_to_CurrentCIA.pdf (sha256:dad0c798ecf3320c7887ed8bdb2820811617951a5c94c1ede6b05da9706560db)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-52.md
---

A federally regulated property and casualty insurance company selects the following thresholds for the premium allocation approach (PAA) eligibility:

1. The annual insurance revenue for the group must be less than or equal to (≤) 2% of the annual insurance revenue for the entity or;

2. The dollar difference between the PAA and the general measurement approach (GMA) must be less than or equal to (≤) 2% of annual insurance revenue of the group of contracts.

| Group of Contracts | Annual Insurance Revenue (\$ million) | Contract Coverage Period (Months) | PAA Estimate of Liability for Remaining Coverage (LRC) (\$ million) | GMA Estimate of Liability for Remaining Coverage (LRC) (\$ million) | Group of contracts is onerous? | Line of Business\* |
|---|---|---|---|---|---|---|
| \#1 | 50 | 12 | 25.20 | 24.50 | No | Auto |
| \#2 | 100 | 18 | 50.10 | 48.20 | No | Property (\$5m) & Auto (\$95m) |
| \#3 | 30 | 24 | 19.80 | 18.20 | No | Property (\$29m) & Auto (\$1m) |
| \#4 | 40 | 24 | 30.00 | 30.00 | Yes | Property |
| \#5 | 3 | 24 | 2.00 | 1.00 | No | Marine |

\*Amounts in parentheses corresponds to annual insurance revenue

## Part a (2.5 points)

Justify whether contracts #1 to #5 are eligible for PAA.

### Explanation

CIA_PAA p. 19-22

0.25 for each good answer eligibility assessment.

0.25 if student justify #1 with coverage period below 1 year.

| Group of Contracts | Threshold #1 | Threshold #2 | Coverage 12 months or less? | Satisfy Threshold #1? | Satisfy Threshold #2? | PAA Eligible? |
|---|---|---|---|---|---|---|
| \#1 | 22% | 1.4% | Yes | No | Yes | Yes |
| \#2 | 45% | 1.9% | No | No | Yes | Yes |
| \#3 | 13% | 5.3% | No | No | No | No |
| \#4 | 18% | 0.0% | No | No | Yes | Yes |
| \#5 | 1% | 33.3% | No | Yes | No | Yes |

## Part b (1.5 points)

Combine contract groups #1 to #5 into the fewest possible number of appropriate groupings under IFRS 17 and fully justify your groupings.

### Explanation

CIA IFRS 17 - Comparison p. 13-15

Group #1: combine old Group #1 & #2 into new group #1

Group #1 and #2 have similar risks since #2 is mostly Auto => Combine

Group #1 and #2 do not have coverage difference of more than one year => Combine

Group #1 and #2 are both non-onerous contracts => Combine

Cannot combine group #3 as there is no other property groups that are non onerous

Cannot combine group #4 with any other property groups since it's onerous

Cannot combine Group #5 with other LOB since underlying risk is different

> [!note] Editor's note
> The one-year limit applies to issue dates, not to the length of coverage. Groups 1 and 2 can be combined if their contracts were issued within one year of each other.
