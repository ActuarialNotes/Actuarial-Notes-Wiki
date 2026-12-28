---
id: "fm-an-165"
exam: "Financial Mathematics"
topic: "Level Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Level+Perpetuity
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a944a664a95d9b70734b856cddeecff45d18a04d0d46750acb55e93b034a0a63
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-165.md
---

A level perpetuity pays $K$ at the start of each period. At its first payment, how does its value compare with $\frac{K}{i}$, the value of the same payments made at the end of each period?

- A) It is $K$ more
- B) It is $K$ less
- C) It is the same
- D) It is twice as much

## Explanation

The value at the first payment is $\frac{K}{d} = K + \frac{K}{i}$: the payment made at once, plus a perpetuity-immediate of the payments that follow.

**Why not the others**

- **B** has the direction reversed. Payments made earlier are worth more.
- **C** ignores the timing. Each payment arrives one period sooner.
- **D** would need $\frac{K}{i}$ to equal $K$, which is not so at an ordinary rate of interest.
