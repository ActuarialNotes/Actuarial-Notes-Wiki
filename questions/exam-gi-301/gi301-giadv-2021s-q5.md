---
id: "gi301-giadv-2021s-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Catastrophe+Risk+Load
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cd7da82501155ed97f3efb7e72088c50833dafec690fbeff12c7a434cd2855b3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021s-q5.md
---

A risk load can be calculated for an account during build-up and on renewal. Consider a portfolio with two accounts, an older account X and a newer account Y.

Under the Marginal Variance method for calculating risk loads, the risk load for account X on build-up is different from the risk load for account X on renewal.

## Part a (0.5 points)

Identify which risk load is larger.

### Explanation

Under the Marginal Variance method, the renewal risk load for account X is greater than the risk load for account X during build-up.

### Examiner Report

This question required the candidate to respond in Excel for part (c). An example of a full credit solution for part (c) is in the Excel solutions spreadsheet. The model solution in this file for part (c) is for explanatory purposes only.

## Part b (1 point)

Explain why there is this difference.

### Explanation

During build-up, the Marginal Variance risk load is a factor times the variance of account X, i.e., Var(X). On renewal, the Marginal Variance risk load is a factor times the variance of the combined accounts X and Y, less the variance of account

Y. That is, Var(X+Y) – Var(Y).

Var(X+Y) – Var(Y) = Var (X) + 2Cov(X,Y) > Var(X) since Cov(X,Y) is greater than 0.

## Part c (3.5 points)

An insurer is renewing these two accounts, X and Y, each of which is exposed to five independent loss events as follows:

| Event (i) i | p(i) | Loss for Account X | Y |
|---|---|---|---|
| 1 | 1.5% | 15,000 | 500 |
| 2 | 1.0% | 9,000 | 2,000 |
| 3 | 2.5% | 6,500 | 2,500 |
| 4 | 3.0% | 4,500 | 5,000 |
| 5 | 2.0% | 1,000 | 10,000 |

- p(i) represents the probability of Event i.
- The risk load multiplier, λ, is 0.000045.

Calculate the renewal risk load for each account using the following methods:

(i) Marginal Variance

(ii) Shapley

### Explanation

(i)

| X | Y | X+Y |
|---|---|---|
| 5,764,994 | 2,883,138 | 11,719,844 |
| 8,836,706 | 5,954,850 | |
| 397.65 | 267.97 | |

Variance

Change in variance

Marginal Variance -

Risk Load

(ii)

| X | Y |
|---|---|
| 5,764,994 | 1,535,856 |
| 1,535,856 | 2,883,138 |

Covariances

X

Y

| X | Y |
|---|---|
| 7,300,850 | 4,418,994 |
| 328.54 | 198.85 |

Shapley value

Shapley - Risk Load
