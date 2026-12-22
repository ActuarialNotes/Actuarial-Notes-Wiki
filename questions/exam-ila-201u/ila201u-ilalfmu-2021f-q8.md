---
id: "ila201u-ilalfmu-2021f-q8"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Principles-Based+Reserving
  - Concepts/Statutory+Accounting+Principles
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1d3addf0446fc1e5b686688598d301baf4f2271f9eea50ab1aba65ccec48b9d6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q8.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

Describe the minimum reserve components required to be calculated under VM-20 for each of the following blocks:

(i) Term policies that pass the stochastic exclusion test

(ii) Indexed UL policies with no secondary guarantees and without a clearly defined hedging strategy that pass the stochastic exclusion test

(iii) UL policies with lifetime secondary guarantees that do not pass the stochastic exclusion test

### Explanation

(i) Since the stochastic exclusion test was passed, the stochastic reserve (SR) is not needed. This block of policies is not eligible for the deterministic exclusion test, so it must calculate the deterministic reserve (DR), along with the net premium reserve (NPR), and any due and deferred premium asset (DDPA) held on account for those policies.

Minimum Reserve = NPR + Max[0, DR – (NPR – DDPA)]

(ii) Since the stochastic exclusion test was passed, the stochastic reserve (SR) is not needed. This block of policies is eligible for the deterministic exclusion test. If the test is passed, the Minimum Reserve is simply the net premium reserve (NPR). If the test is not passed, it must calculate the deterministic reserve (DR), the net premium reserve (NPR), and will also need any due and deferred premium asset (DDPA) held on account for those policies. Minimum Reserve = NPR + Max[0, DR – (NPR – DDPA)]

(iii) Since the stochastic exclusion test was not passed, the stochastic reserve (SR) is needed. This block of policies is not eligible for the deterministic exclusion test, so it must calculate the deterministic reserve (DR), as well as the net premium reserve (NPR), and any due and deferred premium asset (DDPA) held on account for those policies.

Minimum Reserve = NPR + Max[0, Max(DR, SR) – (NPR – DDPA)]

### Examiner Report

This question tested the candidates' understanding of the requirements for PBR, most notably for reporting and disclosures.

Candidates were generally able to identify the minimum reserve components required under VM-20, but full credit was not received unless a formula for the minimum reserve was also provided. A common mistake was not identifying that the Deterministic Exclusion Test should be performed in part (ii) and that the Minimum Reserve varies depending on if it is passed or not.

## Part c (3 points)

Calculate one of the scenario reserves for the VM-20 stochastic reserve assuming the following information.

| Projection Period (y) | Statement Value of Assets | One-Year Forward Treasury Rate |
|---|---|---|
| 0 | 11,350 | |
| 1 | -915 | 1.83% |
| 2 | -970 | 0.25% |

| 3 | 1,065 | 1.56% |
|---|---|---|
| 4 | -900 | 0.10% |
| 5 | -1,105 | 0.89% |
| 6 | -875 | 0.12% |
| 7 | -1,000 | 2.60% |
| 8 | -1,125 | 0.15% |
| 9 | -920 | 0.61% |
| 10 | 9,450 | 0.29% |

### Explanation

| Projection Period (y) | Statement Value of Assets | One-Year Forward Treasury Rate |
|---|---|---|
| 0 | 11,350 | |
| 1 | -915 | 1.83% |
| 2 | -970 | 0.25% |
| 3 | 1,065 | 1.56% |
| 4 | -900 | 0.10% |
| 5 | -1,105 | 0.89% |
| 6 | -875 | 0.12% |
| 7 | -1,000 | 2.60% |
| 8 | -1,125 | 0.15% |
| 9 | -920 | 0.61% |
| 10 | 9,450 | 0.29% |

| Projection Period (y) | Step 1 Negative Statement Value of Assets | Step 2 105% of Treasury | Step 3 Cumulative Discount Factor (y) | Step 4 Discounted Negative Accumulated Deficiencies | Step 5 Greatest Present Value of Accumulated Deficiency (GPVAD) | Step 6 Scenario Reserve |
|---|---|---|---|---|---|---|
| 0 | (11,350) | 0.00% | 1 | | 1,053 | 12,403 |
| 1 | 915 | 1.92% | 0.981147 | 898 | | |
| 2 | 970 | 0.26% | 0.978578 | 949 | | |
| 3 | (1,065) | 1.64% | 0.962808 | (1,025) | | |
| 4 | 900 | 0.11% | 0.961798 | 866 | | |
| 5 | 1,105 | 0.93% | 0.952893 | 1,053 | | |
| 6 | 875 | 0.13% | 0.951694 | 833 | | |
| 7 | 1,000 | 2.73% | 0.926403 | 926 | | |
| 8 | 1,125 | 0.16% | 0.924946 | 1,041 | | |
| 9 | 920 | 0.64% | 0.91906 | 846 | | |
| 10 | (9,450) | 0.30% | 0.91627 | (8,659) | | |

Step 1: Take the negative of the Statement Value of Assets for each projection period

Step 2: Multiply the one-year forward treasury rate by 1.05.

Example: Year 2 = 0.25% \* 1.05 = 0.26%

Step 3: Calculate the cumulative discount rate in each year.

Example: Year 2 = 0.981147 / (1 + 0.26%) = 0.978578

Step 4: Discount the Negative Statement Value of Assets in each year.

Example: Year 2 = 970 \* 0.978578 = 949

Step 5: Find the maximum of the Discounted Negative Accumulated Deficiencies from all years.

Step 6: Add the time 0 Statement Value of Assets to the GPVAD to get the Scenario Reserve.

### Examiner Report

Candidates performed well on this part of the question. Common mistakes included neglecting to multiply the one-year forward rates by 1.05; incorrectly calculating the cumulative discount factor; and not adding the time 0 Statement Value of Assets to the Greatest Present Value of Accumulated Deficiency (GPVAD) to get the Scenario Reserve.
