---
id: "cp312-cfefd-2023s-q8"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Validation"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Market+Risk
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a67f884a1465d6e6c8935720832ad45773d6bcd20a99befef7f075f376c28b9e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2023s-q8.md
---

Your company is interested in purchasing a competitor's existing block of fixed deferred annuities. with minimum interest rate guarantees ranging from 1% to 4%. When interest rates increase rapidly, the product experiences higher than normal lapses because the product's portfolio crediting rate cannot keep up with new money crediting rates.

*Parts (a), (b), (c), (e) are left out: we didn't find them in this exam's learning outcomes.*

## Part d (3 points)

You are looking at the backtesting results of two models,

- In your current model, you observed 93 instances where the net losses exceeded your risk tolerance.
- In an industry model (based on 500 observations generated under a different distribution, but that uses the same risk tolerance metric), you observed 62 instances where the net losses exceeded your risk tolerance.

(i) Compare the two models based on backtesting results.

(ii) Recommend the best model to use. Justify your recommendation.

### Explanation

(i) For the company model:

n = 1,000

p = (1-α) = 0.10

| | |
|---|---|
| Expected number of losses = | 100 |
| x (number of exceedances) = | 122 |
| QPS = 0.2152 | |

QPS with expected number of losses =0.1800

The model performs worse than a model that generates expected number of exceedances.

For the industry model:

n = 500

p = (1-α) = 0.10

| | |
|---|---|
| Expected number of losses = | 50 |
| x (number of exceedances) = | 54 |
| QPS = 0.2128 | |

QPS with expected number of losses =0.2000

(ii) The industry model performs worse than a model that generates expected number of exceedances but is still better than the company model as the QPS is less than the company model QPS. Therefore, it is recommended that the industry model be used.

### Examiner Report

Commentary listed underneath question component.

Candidates did poorly on this past of the question. Partial credits were granted to candidates attempted to calculate p-value and use that to derive a conclusion instead of QPS.
