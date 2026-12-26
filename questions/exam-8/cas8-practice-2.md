---
id: "cas8-practice-2"
exam: "Exam 8"
topic: "Confusion Matrix"
learning_objective: "Classification Ratemaking"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Confusion+Matrix
  - Concepts/Generalized+Linear+Model
  - Concepts/Model+Fit
points: 1.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0936964bbf72954c120be4044fd8f83b8611597a4de38348a5ab14c436daaffe
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-8/cas8-practice-2.md
---

An actuary built a GLM to predict fraudulent claims with binary (fraud, no fraud) outcomes.

The table below summarizes the model output at different probability bands.

Predicted Probability

|  | [0, 0.25) | [0.25, 0.5) | [0.5, 0.75) | [0.75, 1.00] |
|---|---|---|---|---|
| Fraud | 8 | 5 | 8 | 7 |
| No Fraud | 5 | 7 | 2 | 8 |

## Part a (0.5 points)

Calculate the sensitivity of the model using a discrimination threshold of 0.5.

### Explanation

**Predicted**

| Actual | Fraud >=.5 | No Fraud \<.5 | Total |
|---|---|---|---|
| Fraud | 15 | 13 | 28 |
| No Fraud | 10 | 12 | 22 |
|  |  |  | 50 |

Sensitivity: 0.53571429

## Part b (0.5 points)

Calculate the specificity of the model using a discrimination threshold of 0.25.

### Explanation

| Actual | Fraud >=.25 | No Fraud \<.25 | Total |
|---|---|---|---|
| Fraud | 20 | 8 | 28 |
| No Fraud | 17 | 5 | 22 |
|  |  |  | 50 |

Specificity: 0.2272727273

## Part c (0.5 points)

Briefly discuss a potential cost and a potential benefit associated with lowering the discrimination threshold.

### Explanation

There is a trade off with lowering the threshold.

From the source: a lower threshold will result in more true positives and fewer false negatives than a higher threshold, but at the cost of more false positives and fewer true negatives.

Choosing a lower threshold will increase the amount of predicted positives

We want to reduce the amount of false negatives

There is a cost associated with investigating false positives, but that outweighs the benefit of missing false negatives

We usually want to reduce the threshold with high risk/severity claims such as detecting fraud

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The sentence on investigating false positives is worded backwards. The case for a lower threshold is that the cost of missed fraud outweighs the cost of investigating false positives.

### Examiner Report

Reference: Goldburd, M., et al., "Generalized Linear Models for Insurance Rating," CAS Monograph #5, 2nd edition. Pg 82-85

Selection Criteria: This question is directly from the material and is highly representative of potential future questions.

Pitfalls/Mistakes: Not using data correctly to calculate terms

Using the same discrimination threshold for both subparts.
