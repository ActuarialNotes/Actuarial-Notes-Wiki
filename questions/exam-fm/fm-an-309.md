---
id: "fm-an-309"
exam: "Financial Mathematics"
topic: "1st-Order Linear Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/1st-Order+Linear+Approximation
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c8b4b62ae1e4aa91fae2ebd0166e6df147186ea0d8b950bfe31cabf25a693be4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-309.md
---

At a rate of 4%, a set of cash flows has a present value of \$1,000 and a modified duration of 5. What is the first-order linear estimate of its present value at 5%?

- A) \$950
- B) \$990
- C) \$995
- D) \$1,050

## Explanation

The estimate is $P(i) \approx P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$. The change in the rate is 0.01, so the bracket is 1 less 0.05, and the estimate is \$950.

**Why not the others**

- **B** takes off 1%, the change in the rate, and leaves out the duration.
- **C** subtracts the duration as an amount of money.
- **D** has the sign wrong. A rise in the rate lowers the present value.
