---
id: "fm-an-313"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a1d31eb3862bf3c917f8f56ca49dff1ee3f2e44d6101d238782e9ecabec15dc7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-313.md
---

For positive cash flows, both first-order estimates of the present value at a new rate are made. Which order, from lowest to highest, holds whether the rate rises or falls?

- A) Macaulay estimate, linear estimate, exact value
- B) Exact value, linear estimate, Macaulay estimate
- C) Linear estimate, Macaulay estimate, exact value
- D) Linear estimate, exact value, Macaulay estimate

## Explanation

For cash flows whose amounts are all positive, the linear estimate is never above the Macaulay estimate, and the Macaulay estimate is never above the exact present value. The Macaulay estimate is therefore always at least as close.

**Why not the others**

- **A** swaps the two estimates. The linear one is the lower.
- **B** puts both estimates above the exact value. Neither is ever above it.
- **D** puts the Macaulay estimate above the exact value.
