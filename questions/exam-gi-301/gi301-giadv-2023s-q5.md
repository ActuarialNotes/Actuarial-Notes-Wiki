---
id: "gi301-giadv-2023s-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Catastrophe+Risk+Load
  - Concepts/Shapley+Value
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:73ac58abcfd61e8109074752fd00bec3239b5003153304072a1a5cfc7fd40f89
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q5.md
---

JKL Reinsurance Company is planning to write three reinsurance treaties covering hurricane claims. The output from hurricane catastrophe modeling shows that there are six possible scenarios from writing these reinsurance treaties. You are provided with the following information:

| Scenario | Probability | Loss to Treaty P | Loss to Treaty Q | Loss to Treaty R |
|---|---|---|---|---|
| U | 0.80 | 0 | 0 | 0 |
| V | 0.08 | 50,000 | 100,000 | 80,000 |
| W | 0.06 | 0 | 150,000 | 120,000 |
| X | 0.03 | 100,000 | 0 | 175,000 |
| Y | 0.02 | 200,000 | 220,000 | 250,000 |
| Z | 0.01 | 0 | 300,000 | 0 |

JKL calculates the risk loads based on variance with a multiplier λ equal to 0.00000025.

## Part a (1.5 points)

Calculate the renewal risk load for each treaty using the Marginal Variance method.

### Explanation

For each treaty (P, Q, and R), and the total of all combined, calculate:

- E(L) = sum over scenarios: p × L
- E($L^{2}$) = sum over scenarios: p × $L^{2}$
- Var(L) = E($L^{2}$) - E(L$)^{2}$

For each treaty combination, (P+Q, P+R, Q+R), calculate:

- E(L), E($L^{2}$) and Var(L)
- Covariance = (Var – Var for the two treaties)/2

For each treaty (P, Q, and R):

- MV = Var for the total – Var for the other two treaties combined
- Renewal RL = λ × MV

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

Note that the scenarios, U to Z, are not independent.

L = Loss, p = Probability, Var = Variance, Cov = Covariance,

MV = Marginal Var, RL = Risk Load

## Part b (1 point)

Calculate the renewal risk load for each treaty using the Shapley method.

### Explanation

For each treaty combination, (P+Q, P+R, Q+R), calculate:

- E(L), E($L^{2}$) and Var(L), Covariance

For treaty P, Shapley Value = Var for P + Cov for P+Q + Cov for P+R

For treaty Q, Shapley Value = Var for Q + Cov for P+Q + Cov for Q+R

For treaty R, Shapley Value = Var for R + Cov for P+R + Cov for Q+R

For each treaty (P, Q, and R): Renewal RL = λ × Shapley Value

## Part c (0.5 points)

JKL is considering using the Covariance Share method to calculate the risk loads instead of the Shapley method.

Explain how the risk loads calculated using the Covariance Share method would differ from those using the Shapley method.

### Explanation

The Shapley method allocates the covariance equally between the accounts while the Covariance Share method allocates the covariance in proportion to the loss size.
