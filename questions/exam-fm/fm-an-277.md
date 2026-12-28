---
id: "fm-an-277"
exam: "Financial Mathematics"
topic: "Convexity"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Convexity
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d032ecdea29c9e1423c4152d42a306d80750168c45bed0c2265c55010b6d20cd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-277.md
---

Two sets of cash flows have the same present value and the same modified duration, and the first has the greater convexity. After a small change in the rate, how do their second-order estimated values compare?

- A) The first is higher only if the rate has fallen
- B) The first is higher only if the rate has risen
- C) The first is higher whichever way the rate moved
- D) The two are equal, because the durations are the same

## Explanation

The convexity term of the second-order estimate is $\frac{(i - i_0)^2}{2}\,\text{Conv}_{\text{mod}}$. The squared change is positive in either direction, so the greater convexity gives the higher estimate after a rise or a fall.

**Why not the others**

- **A** treats the convexity term as though its sign followed the direction of the change. The change is squared.
- **B** makes the same mistake in the other direction.
- **D** stops at the first-order estimate. Equal durations make the duration terms equal, and the convexity terms still differ.
