---
id: "fm-an-160"
exam: "Financial Mathematics"
topic: "Payment Amount"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Payment+Amount
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e4a9770083e0cc3c93399228b7321c8fe2ef49e88c2a53cd7342265d8e1001e5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-160.md
---

A loan is repaid by 60 level payments of $P$. The principal repaid in the 25th payment is $\text{PR}_{25} = P\,v^{x}$. What is $x$?

- A) 24
- B) 25
- C) 35
- D) 36

## Explanation

The exponent is $n - k + 1$, the number of payments left when the $k$th payment itself is counted. Here it is 60 - 25 + 1 = 36.

**Why not the others**

- **A** is the number of payments made before the 25th.
- **B** is the payment's own number.
- **C** is 60 - 25, which leaves the 25th payment out of those left.
