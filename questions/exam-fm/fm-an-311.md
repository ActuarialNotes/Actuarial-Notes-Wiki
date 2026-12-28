---
id: "fm-an-311"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:229afc0d278c6b45bc53a72d72bfc64de6bdf7cd9e5013833bb234694f44ba62
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-311.md
---

The estimate $P(i) \approx P(i_0)\left(\frac{1+i_0}{1+i}\right)^{D_{\text{mac}}(i_0)}$ moves a present value to a new rate by treating the cash flows as what?

- A) A single payment due at their plain average time
- B) A single payment due at the time of the last cash flow
- C) A single payment due at their modified duration
- D) A single payment due at their Macaulay duration

## Explanation

The estimate moves the present value to the new rate as if all the cash flows were one payment due at time $D_{\text{mac}}$. The factor $\left(\frac{1+i_0}{1+i}\right)^{t}$ is what revalues a single payment due at time $t$.

**Why not the others**

- **A** leaves out the weights. The exponent is the Macaulay duration, in which each time is weighted by present value.
- **B** uses the time of the last payment and ignores when the earlier ones fall.
- **C** uses the duration that belongs to the linear estimate, $P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$.
