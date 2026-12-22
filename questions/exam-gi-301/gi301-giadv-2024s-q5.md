---
id: "gi301-giadv-2024s-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Catastrophe+Risk+Load
  - Concepts/Shapley+Value
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:eec3aeb0686558555798ffc8e53d098868d7e484c71df3cd6e5e2ee3eaeb2401
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q5.md
---

A reinsurance company is renewing three accounts, X, Y and Z, each of which is exposed to three possible claim events, 1, 2 and 3, which are independent of each other.

| Event (i) i | p(i) | Loss for Account X | Y | Z |
|---|---|---|---|---|
| 1 | 0.5% | 40,000 | 20,000 | 10,000 |
| 2 | 1.1% | 20,000 | 10,000 | 5,000 |
| 3 | 2.1% | 5,000 | 1,000 | 500 |

- p(i) represents the probability of event i.
- The risk load multiplier, λ, equals 0.000024.

## Part a (3.5 points)

Calculate the renewal risk load for each account using the following methods:

(i) Marginal Variance

(ii) Shapley

### Explanation

(i) Marginal Variance

For each account j, the variance is equal to the sum over the events of

$\mathrm{Loss}_{j}$(i$)^{2}$ × p(i) × [1 - p(i)].

For the three accounts combined, the variance is calculated in a similar manner. For each account, the marginal variance is the variance for the three accounts

combined minus the sum of the variance for the other two accounts.

For each account, the risk load is the marginal variance for the account times λ.

(ii) Shapley

Create a variance-covariance matrix for the three accounts as follows:

For each cell (j, k) in the 3×3 matrix representing account j and account k the value is the sum over events i of $\mathrm{Loss}_{j}$(i) × $\mathrm{Loss}_{k}$(i$)^{2}$ × p(i) × [1 - p(i)].

For each account, the Shapley value is the sum of its variance and the covariances

with the other two accounts (i.e., sum of the account column)

For each account, the risk load is the Shapley value for the account times λ.

### Examiner Report

This question tested a candidate's ability to calculate property catastrophe risk loads based upon Mango's approach. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

Note that the events are independent when calculating variance for the accounts.

## Part b (0.5 points)

Demonstrate that the Shapley method is renewal additive.

### Explanation

Calculate the variance for the three accounts combined as follows:

For each event i, the loss, L(i) is the sum of the losses for each account. The variance for the three accounts combined is equal to the sum over the

events i of Loss(i$)^{2}$ × p(i) × [1 - p(i)].

The risk load for the three accounts combined is the variance for the three

accounts combined times λ.

Add the risk load for the three accounts from the Shapley method.

These two risk load amounts should be equal which demonstrates that the Shapley

method is renewal additive.
