---
id: "fm-an-196"
exam: "Financial Mathematics"
topic: "Drop Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Drop+Payment
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0df15a15827b06282d47210207a2c5d0a5e2f14656eb7f464e9523246795e249
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-196.md
---

A loan's regular payments are made at the start of each period, at times 0 to $m-1$, and are followed by a drop payment. When is the drop payment made?

- A) Time $m-1$, with the last regular payment
- B) Time $m-1$, replacing the last regular payment
- C) Time $m$, one period after the last regular payment
- D) Time $m+1$, two periods after the last regular payment

## Explanation

The last regular payment is at time $m-1$, and the drop payment comes one period after it, at time $m$. The equation of value is $L = K\,\ddot{a}_{\overline{m}|i} + X\,v^{m}$.

**Why not the others**

- **A** is the timing of a balloon payment, which is added to the last regular payment.
- **B** removes a regular payment. All $m$ of them are made in full.
- **D** is the time that applies when the regular payments are at the end of each period, at times 1 to $m$.
