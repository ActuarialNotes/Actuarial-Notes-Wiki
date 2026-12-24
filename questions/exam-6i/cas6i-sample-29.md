---
id: "cas6i-sample-29"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Premium+Allocation+Approach
  - Concepts/Contractual+Service+Margin
  - Concepts/Reinsurance+Contracts+Held
points: 2.25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ea06a143d490667eb9522c4f77238d2ae28c877b71d1b8be54933b5a85dbc9e6
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 3, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on PAA eligibility, June 2022, p.18-22, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_Assessing_Eligibility_for_the_Premium_Allocation_Approach.pdf (sha256:9be65b3ac37f848e62a4a5df1359e2dfc4a33f0452ac43d226b0777cb1aa3f33)"
    - "EY, Applying IFRS 17, p.207, 217 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-29.md
---

An entity has an annual insurance revenue of \$50 million.

Insurance contracts are divided into four groups under IFRS 17.

The entity selects the following thresholds for the premium allocation approach (PAA) eligibility:

1. The annual insurance revenue for the group must be less than or equal to (≤) 1% of the annual insurance revenue for the entity or;

2. The dollar difference between the PAA and the general measurement approach (GMA) must be less than or equal to (≤) 1% of annual insurance revenue of the group of contracts.

| Group of Contracts | Annual Insurance Revenue (\$ million) | Contract Coverage Period (Months) | PAA Estimate of Liability for Remaining Coverage (LRC) (\$ million) | Fulfillment Cash Flow (FCF) Estimate (\$ million) | Contractual Service Margin (CSM) Estimate (\$ million) |
|---|---|---|---|---|---|
| \#1 | 5 | 12 | 5 | -1 | 3 |
| \#2 | 42 | 24 | 2.5 | -2 | 4.4 |
| \#3 | 2.5 | 24 | 0.5 | -1 | 1.75 |
| \#4 | 0.5 | 24 | 1 | -1 | 0.75 |

## Part a (1.75 points)

Explain whether each group of contracts is eligible for the PAA.

### Explanation

(1.75) (CIA_PAA p.19)

- We give 0.25 for each good answer eligibility assessment.
- Give 0.25 if candidate justify #1 with coverage period below 1 year.
- Give 0.25 if the candidate calculates GMA = FCF + CSM at least one time in #2 and #3
- Give 0.25 if candidate justify #4 with threshold 1. Annual Insurance Revenue for the group is \<= 1% of annual insurance revenue for the entity.

\#1: Coverage period of 12 months. Eligible for PAA.

| \#2 | Coverage period over 1 year. |  |
|---|---|---|
|  | PAA estimate of LRC | 2.5 |
|  | GMA estimate of LRC | 2.4 |
|  | Threshold #2 | 0.2% |

- Below or equal to threshold. Eligible for PAA

| \#3 | Coverage period over 1 year. |  |
|---|---|---|
|  | PAA estimate of LRC | 0.5 |
|  | GMA estimate of LRC | 0.75 |
|  | Threshold #2 | -10% |

- Above threshold. Not eligible for PAA

\#4: Threshold #1 1.0%

- Below or equal to threshold. Eligible for PAA

## Part b (0.5 points)

State one difference between the CSM for insurance contracts issued and the CSM for reinsurance contracts held.

### Explanation

(CIA_IFRS_1 p.18-19)

For reinsurance contracts, it can be positive or negative, (0.25 point) whereas for underlying insurance contracts, it can only be positive (0.25 point)
