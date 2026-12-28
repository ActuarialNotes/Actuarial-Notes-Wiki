---
id: "fm-an-308"
exam: "Financial Mathematics"
topic: "1st-Order Linear Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/1st-Order+Linear+Approximation
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:79934726e916849d56e5f36f6a0dd406504725c06d936a382a1028168d742416
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-308.md
---

On a graph of present value against the interest rate, what is the estimate made from the present value and modified duration at the current rate?

- A) The curve itself, read off at the new rate
- B) The straight line joining two points of the curve
- C) The tangent line to the curve at the current rate
- D) The parabola fitted to the curve at the current rate

## Explanation

The estimate $P(i) \approx P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$ is the tangent line to $P(i)$ at $i_0$, the first-order Taylor approximation.

**Why not the others**

- **A** is the exact present value. The estimate uses only what is known at the current rate.
- **B** needs the present value at two rates. The estimate uses the value and the slope at one.
- **D** is the second-order estimate, which adds a convexity term for the curvature.
