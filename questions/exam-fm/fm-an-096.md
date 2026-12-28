---
id: "fm-an-096"
exam: "Financial Mathematics"
topic: "Equation of Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Equation+of+Value
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2871b03c1852d6cea58d65c48676f2ec9596da23e6a068155777363ed43abed1
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-096.md
---

An equation of value uses time 3 as its comparison date. How is a payment due at time 5 brought into it?

- A) Accumulated for 2 periods
- B) Discounted for 2 periods
- C) Discounted for 5 periods
- D) Accumulated for 3 periods

## Explanation

A payment after the comparison date $T$ is discounted to it, and its factor is $(1+i)^{T-t}$. With $T = 3$ and $t = 5$ the factor is $(1+i)^{-2}$, a discount of 2 periods.

**Why not the others**

- **A** has the right number of periods and the wrong direction. A payment is accumulated only when it falls before the comparison date.
- **C** discounts the payment to time 0, which is a different comparison date.
- **D** accumulates from time 0 to time 3, as though the payment were made at time 0.
