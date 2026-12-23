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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:01b5389f5c5efcacfcdd14aa9ccafbad30d5efea104a5c5f5098018b4660e49d
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2021, Q5, p. 169, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2021, Q5, pp. 222-223, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S21ADVQ5, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S21ADVQ5, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S21ADVQ5*.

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

| | X | Y | X+Y |
|---|---|---|---|
| Variance | 5,764,994 | 2,883,138 | 11,719,844 |
| Change in variance | 8,836,706 | 5,954,850 | |
| Marginal Variance - Risk Load | 397.65 | 267.97 | |

(ii)

| Covariances | X | Y |
|---|---|---|
| X | 5,764,994 | 1,535,856 |
| Y | 1,535,856 | 2,883,138 |

| | X | Y |
|---|---|---|
| Shapley value | 7,300,850 | 4,418,994 |
| Shapley - Risk Load | 328.54 | 198.85 |
