---
id: "fm-an-276"
exam: "Financial Mathematics"
topic: "Convexity"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Convexity
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5a4caa7eaea645c1fb48f004608243d0ff2e90f3cdd62689cadf3fa03c2f9871
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-276.md
---

A single payment is due at time 3. What is its Macaulay convexity?

- A) 3
- B) 9
- C) 12
- D) 27

## Explanation

Macaulay convexity is the average of the squared times of the cash flows, each weighted by its present value. With one payment the average is that payment's squared time, $t^2 = 9$.

**Why not the others**

- **A** is the time itself. The convexity uses the squared time.
- **C** is $t(t+1)$, the numerator of the modified convexity of a single payment, $\frac{t(t+1)}{(1+i)^2}$.
- **D** cubes the time. The time is squared.
