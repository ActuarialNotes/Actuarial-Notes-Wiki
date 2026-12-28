---
id: "fm-an-297"
exam: "Financial Mathematics"
topic: "Forward Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Forward+Rate
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:28aab818e50f8b44e2282adbaf60fa18750b0b9a3d42accc9cf24ca43ab1a183
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-297.md
---

Zero-coupon bonds paying 1 at times 2 and 3 cost 0.88 and 0.80 today. What one-year rate do these prices imply for the year from time 2 to time 3?

- A) 8%
- B) 10%
- C) 20%
- D) 25%

## Explanation

With $P(t)$ the price of a zero-coupon bond paying 1 at time $t$, the one-year rate from time $t$ is $f_t = P(t)/P(t+1) - 1$. Here 0.88 divided by 0.80 is 1.10, so the rate is 10%.

**Why not the others**

- **A** subtracts the prices. The rate comes from their ratio.
- **C** is the discount on the 3-year bond, 1 less 0.80.
- **D** is the total growth on the 3-year bond over all three years, 1 divided by 0.80, less 1.
