---
id: "capstone-an-121"
exam: "Exam ACIA-CAPSTONE"
topic: "Kaplan-Meier Estimator"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Kaplan-Meier+Estimator
answer: "0.3771"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c2d6c74949a31de514a868707e6b04eead6db6cb6486d9a7ffe35ad142fa4924
  sources:
    - "Actuarial Community, Loss Data Analytics, section 4.3.2.2, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-121.md
---

An insurer follows 12 disability claims from the date each began. Some claims terminate, and others leave the study while still open.

| Time (months) | 1 | 2 | 4 | 5 | 6 | 8 | 9 | 10 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Terminated | 1 | 0 | 2 | 0 | 1 | 0 | 2 | 0 |
| Left the study (censored) | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 3 |

Calculate the Kaplan-Meier estimate of the probability that a claim is still open just after month 9. Give your answer to four decimal places.

## Explanation

| Time | At risk | Terminated | Factor | Estimate |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 12 | 1 | 11/12 | 0.9167 |
| 4 | 10 | 2 | 8/10 | 0.7333 |
| 6 | 7 | 1 | 6/7 | 0.6286 |
| 9 | 5 | 2 | 3/5 | 0.3771 |

The estimate is **0.3771**. A claim that left the study counts as at risk up to the month it left and not after.

**Common wrong entries**

- **0.5** is ${}6/12$, which treats the censored claims as open for the whole study.
- **0.3333** is ${}3/9$, which drops the three claims censored before month 9 from the start.
- **0.4377** is ${}e^{-0.8262}$, the estimate from the Nelson-Aalen estimator.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html), section 4.3.2.2, on the product-limit estimator.
