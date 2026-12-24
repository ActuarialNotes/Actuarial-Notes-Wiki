---
id: "gi301-giadv-2023f-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Catastrophe+Risk+Load
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1f5620b6aeba6c74622392cb37ef8cf0acad8ae3e59b27257e3a8461ef55f315
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2023, Q5, p. 174, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2023, Q5, pp. 232-233, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F23ADVQ5, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F23ADVQ5, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023f-q5.md
---

ABC Reinsurance Company has three property catastrophe accounts, X, Y and Z.

You are given the following information:

| Account | X | Y | Z |
|---|---|---|---|
| Expected Losses | 5,000 | 4,000 | 2,500 |
| Coefficient of Variation (CoV) | 45% | 25% | 30% |

| Correlation of Losses Between Accounts | X | Y | Z |
|---|---|---|---|
| X | 1.0 | 0.4 | 0.7 |
| Y | 0.4 | 1.0 | 0.2 |
| Z | 0.7 | 0.2 | 1.0 |

- ABC uses the Marginal Surplus method to calculate risk loads.
- The required return on marginal surplus is 10% and the z-score is 1.5.

## Part a (1.5 points)

Calculate the renewal risk loads for each of the three accounts (X, Y and Z) using the Marginal Surplus method.

### Explanation

The RL multiplier for the Marginal Surplus method is the return on marginal surplus times the z-score divided by (1 plus the return on marginal surplus).

SD(XYZ) = [Var(X) + Var(Y) + Var(Z) + 2Corr(X,Y)SD(X)SD(Y) +

2Corr(X,Z)SD(X)SD(Z) + 2Corr(Y,Z)SD(Y)SD(Z)]${}^{0.5}$

SD(X) = CoV(X)×EL(X), SD(Y) = CoV(Y)×EL(Y), SD(Z) = CoV(Z)×EL(Z)

Marginal SD(X) = SD(XYZ) - [Var(Y) + Var(Z) +2Corr(Y,Z)SD(Y)SD(Z)]${}^{0.5}$

Marginal SD(Y) = SD(XYZ) - [Var(X) + Var(Z) +2Corr(X,Z)SD(X)SD(Z)]${}^{0.5}$

Marginal SD(Z) = SD(XYZ) - [Var(X) + Var(Y) +2Corr(X,Y)SD(X)SD(Y)]${}^{0.5}$

For each account, RL = Marginal SD × RL multiplier for Marginal Surplus method.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F23ADVQ5*.

EL = Expected Losses, Var = Variance, SD = standard deviation,

CoV = coefficient of variation, Corr = Correlation, RL = Risk Load

## Part b (1.5 points)

ABC is considering using the Marginal Variance method to allocate risk loads. The risk load for the combined portfolio of the three accounts is the same as that calculated using the Marginal Surplus method.

Calculate the renewal risk loads for each of the three accounts using the Marginal Variance method.

### Explanation

The RL multiplier for the Marginal Variance method is the RL multiplier for Marginal Surplus method divided by SD(XYZ).

Marginal Var(X) = Var(XYZ) - [Var(Y) + Var(Z) +2Corr(Y,Z)SD(Y)SD(Z)]

Marginal Var(Y) = Var(XYZ) - [Var(X) + Var(Z) +2Corr(X,Z)SD(X)SD(Z)]

Marginal Var(Z) = Var(XYZ) - [Var(X) + Var(Y) +2Corr(X,Y)SD(X)SD(Y)]

For each account, RL = Marginal Var × RL multiplier for Marginal Variance method.

## Part c (1 point)

Demonstrate that the renewal risk loads for accounts X, Y and Z, as calculated in both parts (a) and (b), are not renewal additive.

### Explanation

For the combined total of all accounts, the RL is 454 under both the Marginal Surplus and Marginal Variance methods.

The sum of the RLs equals 408 under the Marginal Surplus method and 637 under the Marginal Variance method. Neither equals the RL for the combined total of all accounts. As such, they are both not renewal additive.
