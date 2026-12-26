---
id: "capstone-an-123"
exam: "Exam ACIA-CAPSTONE"
topic: "Kaplan-Meier Estimator"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Kaplan-Meier+Estimator
answer: "B, C, E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ce4f8586ff33210c4ba0085147efc312cde1cd433ed4ddcf389719f365687977
  sources:
    - "Actuarial Community, Loss Data Analytics, section 4.3.2.2, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-123.md
---

A mortality study has right-censored data. Which of the following statements about the Kaplan-Meier estimate of the survival function are true?

Select every option that applies.

- A) It falls at each time a life is censored
- B) It stays level between one death time and the next
- C) A life censored at the same time as a death is counted as at risk for that death
- D) It always reaches zero at the largest time in the data
- E) If no life is censored, it equals the proportion of lives still alive

## Explanation

The answer is **B, C and E**.

- **A** is false. Censoring reduces the number at risk for later deaths, but the estimate changes only when a death occurs.
- **B** is true. The estimate is a step function with a step at each death time.
- **C** is true by convention. The life was still under observation when the death occurred.
- **D** is false. It reaches zero only if the last life observed dies. If that life is censored, the estimate stops above zero.
- **E** is true. With no censoring, the number at risk at each death time is the number who survived the one before. The product then collapses to the number alive divided by the starting number.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html), section 4.3.2.2, on the product-limit estimator.
