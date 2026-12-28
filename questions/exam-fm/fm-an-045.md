---
id: "fm-an-045"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e78080cf039e8c9366872c8ffeec7d00856f53e3ed7b0f31464c439b0606efe7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-045.md
---

The effective rate of interest rises and nothing else changes. What happens to the present value of a payment due in 5 years?

- A) It rises, because the payment earns more interest
- B) It falls, because each year's discounting is heavier
- C) It is unchanged, because the payment itself is fixed
- D) It falls only if the rate was below the rate of discount

## Explanation

The present value of a payment $C$ due at time $t$ is $C\,v^t$ with $v = \frac{1}{1+i}$. A larger $i$ makes $v$ smaller, so the present value falls.

**Why not the others**

- **A** describes the accumulated value, which grows with the rate. A present value moves the other way.
- **C** treats the present value as the payment. The payment is fixed, but its value today depends on the rate.
- **D** adds a condition the relationship does not have. $v$ falls whenever $i$ rises.
