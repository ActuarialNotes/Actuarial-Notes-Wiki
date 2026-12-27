---
id: "cas7-practice-2"
exam: "Exam 7"
topic: "Stochastic Reserving"
learning_objective: "Estimation of Claims Liabilities"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Parameter+Estimation
  - Concepts/Chain+Ladder+Method
  - Concepts/Predictive+Distribution
points: 1.75
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e73b2c2342efeea8bf4aea1ac3bb9a645de9b430952302598844bbfa847e4e4c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-7/cas7-practice-2.md
---

Given the following information in (\$000s) as of December 31, 2021:

**Incremental Paid Loss as of (months)**

| Accident Year | 12 | 24 | 36 | 48 |
|---|---|---|---|---|
| 2018 | 50,000 | 25,000 | 10,000 | 5,750 |
| 2019 | 70,000 | 32,000 | 11,500 |  |
| 2020 | 85,000 | 35,000 |  |  |
| 2021 | 90,000 |  |  |  |

- Assume there is no development after 48 months.

- Assume the dispersion parameters are identical for all cells.

## Part a (1.25 points)

Calculate the expected unpaid losses for accident years 2020 and 2021 using the Over-Dispersed Poisson (ODP) Cross-Classified Model.

### Explanation

Taylor, pg. 27

|  | 12 | 24 | 36 | 48 |
|---|---|---|---|---|
| Incremental Loss | 295,000 | 92,000 | 21,500 | 5,750 |
| β | 0.576 | 0.259 | 0.101 | 0.063 |

| Accident Year | Cumulative Loss | α |
|---|---|---|
| 2018 | 90,750 | 90,750 |
| 2019 | 113,500 | 121,178 |
| 2020 | 120,000 | 143,680 |
| 2021 | 90,000 | 156,121 |

Taylor, pg. 27

Note to Graders - if candidate acknowledges the chain ladder as equal and uses it full credit can be awarded

| Accident Year | Expected Unpaid Losses |
|---|---|
| 2020 | 23,680 |
| 2021 | 66,121 |

## Part b (0.5 points)

Briefly describe two implications of the relationship between the ODP Cross-Classified Model and the conventional chain ladder method.

### Explanation

Taylor, pg. 25

Forecasts obtained from the ODP Mack and ODP cross-classified models are identical and equal to those obtained from the conventional chain ladder, despite the very different formulations of the models.

Cross-classified model is formulated in terms of parameters thus one may obtain forecasts without any consideration of the parameters directly, but working as if the model were an ODP Mack model

### Examiner Report

Reference: Taylor, G. and Mcguire, G., "Stochastic Loss Reserving Using Generalized Linear Models", CAS Monograph #3, Chapters1-6. Including errata. Pages 25-27

Selection Criteria: More than half candidate got full credit, representitive of standard stochastic reserving problem.

Full Credit Narrative:

Full credit for part a if formula and application of formula correct, and arrive at the correct answers for 2020 and 2021

Correctly identify the two implications between ODP and CL

Pitfalls/Mistakes:

1. calculation errors, not using the correct formula. Example include wrong β's in the denominator when calculating α, some candidates subtract all β's instead of only the β's for the remaining development periods

2. Not providing two answers. Common mistake - not elaborating on you can obtain forecasts without directly estimating parameters, just working as if it were an ODP Mack model. And duplicating the first answer with different variations
