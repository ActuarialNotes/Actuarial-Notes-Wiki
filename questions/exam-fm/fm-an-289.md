---
id: "fm-an-289"
exam: "Financial Mathematics"
topic: "Modified Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Modified+Duration
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fd540ff5b6914bae7383eebec02e69a68d563c6d840e4ef965722de245771242
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-289.md
---

At a positive effective rate $i$, a set of cash flows has a Macaulay duration of 9 years. What can be said of its modified duration?

- A) It is 9 years, because both are measured in years
- B) It is below 9 years, because 9 is divided by $(1+i)$
- C) It is above 9 years, because 9 is multiplied by $(1+i)$
- D) It is 8 years, because one period is always taken off

## Explanation

The link is $D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}$. When $i > 0$ the divisor is above 1, so the result is less than the Macaulay duration.

**Why not the others**

- **A** treats the two measures as one. At a positive rate the modified measure is the smaller.
- **C** applies the factor the wrong way. Multiplying by $(1+i)$ goes from the modified measure to the Macaulay one.
- **D** subtracts where the link divides.
