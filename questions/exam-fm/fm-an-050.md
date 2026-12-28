---
id: "fm-an-050"
exam: "Financial Mathematics"
topic: "Current Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Current+Value
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:afd3c3d9764cc9165cd282cf07ed0b33dde10907ea5cb4ec706eba1353354afb
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-050.md
---

Payments are made at times 0, 3 and 6, and their current value at time 4 is wanted. How is each payment moved to time 4?

- A) All three payments are discounted, as for a value at time 0
- B) All three payments are accumulated, as for a value at time 6
- C) Those at 0 and 3 are accumulated; that at 6 is discounted
- D) Those at 0 and 3 are discounted; that at 6 is accumulated

## Explanation

Cash flows before the valuation date are accumulated to it, and cash flows on or after it are discounted. Times 0 and 3 come before time 4, and time 6 comes after it.

**Why not the others**

- **A** gives the present value at time 0, a different date from the one asked for.
- **B** gives the future value at time 6, again a different date.
- **D** has the two directions reversed. A payment already made has earned interest by time 4, and a payment still to come is worth less than its amount.
