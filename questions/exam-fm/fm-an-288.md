---
id: "fm-an-288"
exam: "Financial Mathematics"
topic: "Modified Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Modified+Duration
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:05cb3493c29fe05d997080eb99849392ad763e163572a48442b418b509b84c5b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-288.md
---

For positive cash flows, why does $D_{\text{mod}} = -\frac{P'(i)}{P(i)}$ carry a minus sign?

- A) Because $P(i)$ is negative, so the result is positive
- B) Because the rate is taken to fall rather than to rise
- C) Because $P'(i)$ is negative, so the result is positive
- D) Because a rise in the rate should give a negative result

## Explanation

With positive cash flows, $P'(i) = -\sum_t t\,R_t\,(1+i)^{-t-1}$ is negative. The minus sign makes the result positive.

**Why not the others**

- **A** puts the negative sign on the wrong quantity. The present value of positive cash flows is positive, and its derivative is negative.
- **B** reads the sign as a direction of movement. The measure describes the fall in present value as the rate rises.
- **D** has the purpose reversed. Without the sign the ratio would be negative.
