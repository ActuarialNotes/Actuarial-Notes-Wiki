---
id: "fm-an-273"
exam: "Financial Mathematics"
topic: "Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Duration
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:27967323d18adbe78e9d50b976dca2f0e0beab0bd366576af53befb8706211bc
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-273.md
---

At an effective rate of 5%, a set of cash flows has a Macaulay duration of 12.6. What is its modified duration?

- A) 0.63
- B) 11.97
- C) 12.00
- D) 13.23

## Explanation

The two measures are linked by $D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}$. Dividing 12.6 by 1.05 gives 12.

**Why not the others**

- **A** multiplies by the rate, 5%, where the link divides by $(1+i)$.
- **B** multiplies by $(1-i)$, taking 5% off. The link divides by $(1+i)$.
- **D** multiplies by $(1+i)$, which turns a modified duration into a Macaulay duration.
