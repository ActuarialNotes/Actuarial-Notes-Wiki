---
id: "fm-an-123"
exam: "Financial Mathematics"
topic: "Annuities"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Annuities
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e3fabbad9cc97f06b5dd2dd0dd45c7e389d683de856150692c9cdc68f5f0c930
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-123.md
---

An annuity-immediate of 8 yearly payments is valued at time 3, just after the third payment. How are its payments treated?

- A) All eight are discounted to time 3
- B) All eight are accumulated to time 3
- C) Three are accumulated and five are discounted
- D) Three are discounted and five are accumulated

## Explanation

On a date inside the term, the payments already made are accumulated and the payments still to come are discounted. At time 3 the value is $s_{\overline{3}|} + a_{\overline{5}|}$ per unit of payment.

**Why not the others**

- **A** treats time 3 as a date before the first payment. Three payments have already been made by then.
- **B** treats time 3 as the end of the term. Five payments are still to come.
- **D** reverses the two groups. A payment already made is carried forward, and a payment to come is brought back.
