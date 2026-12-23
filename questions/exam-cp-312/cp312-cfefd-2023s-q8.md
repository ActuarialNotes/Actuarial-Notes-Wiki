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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:75f04fdd0f448bae8be1602197eddbffe4c8ba65c837dde26222b542876b1589
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 55–56, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 93–97, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab CFEFD S23 Q8d, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2023s-q8.md
---

Your company is interested in purchasing a competitor's existing block of fixed deferred annuities.

*Parts (a), (b), (c), (e) are no longer on this exam and left out.*

## Part d (3 points)

The risk tolerance level is 90% VaR of net losses, including hedge costs.

You are looking at the backtesting results of two models,

- In your current model, you observed 93 instances where the net losses exceeded your risk tolerance.
- In an industry model (based on 500 observations generated under a different distribution, but that uses the same risk tolerance metric), you observed 62 instances where the net losses exceeded your risk tolerance.

> [!note] Editor's note
> The question doesn't say how many observations the current model has. The SOA's answer uses 1,000.

(i) Compare the two models based on backtesting results.

(ii) Recommend the best model to use. Justify your recommendation.

### Explanation

(i) For the company model:

n = 1,000

p = (1-α) = 0.10

Expected number of losses = 100

x (number of exceedances) = 122

QPS = 0.2152

QPS with expected number of losses =0.1800

The model performs worse than a model that generates expected number of exceedances.

For the industry model:

n = 500

p = (1-α) = 0.10

Expected number of losses = 50

x (number of exceedances) = 54

QPS = 0.2128

QPS with expected number of losses =0.2000

(ii) The industry model performs worse than a model that generates expected number of exceedances but is still better than the company model as the QPS is less than the company model QPS. Therefore, it is recommended that the industry model be used.

> [!note] Editor's note
> The SOA's answer uses 122 and 54 exceedances, but the question gives 93 and 62. With $p = 0.10$, the quadratic probability score is $\frac{2}{n}\left[x(1-p)^2 + (n-x)p^2\right]$. For the current model (93 of 1,000) it is 0.1688, for the industry model (62 of 500) it is 0.2184, and for a model with exactly the expected number it is 0.1800. The current model does better than that benchmark and the industry model does worse, so the current model is the one to recommend, the reverse of the SOA's answer.

### Examiner Report

Commentary listed underneath question component.

Candidates did poorly on this past of the question. Partial credits were granted to candidates attempted to calculate p-value and use that to derive a conclusion instead of QPS.
