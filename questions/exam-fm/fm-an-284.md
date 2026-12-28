---
id: "fm-an-284"
exam: "Financial Mathematics"
topic: "Macaulay Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Macaulay+Duration
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:659333574986c4320394321f966c780d3ba48f56bb7afb6aa91bcfacd225b4de
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-284.md
---

Two payments have equal present values. One is due at time 2 and the other at time 6. What is their Macaulay duration?

- A) 2
- B) 3
- C) 4
- D) 8

## Explanation

The measure is the average time at which the cash flows are paid, each time weighted by the present value of its cash flow. Equal present values give equal weights, so it is the plain average of 2 and 6, which is 4.

**Why not the others**

- **A** is the time of the first payment alone.
- **B** halves the later time. The average takes both times.
- **D** adds the two times and does not divide by the total weight.
