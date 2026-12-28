---
id: "fm-an-073"
exam: "Financial Mathematics"
topic: "Net Present Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Net+Present+Value
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:735c24db82cf7103f5a7fd02a6e9a57f8e677506b2413771edf1b021e4a5889a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-073.md
---

A project needs an outlay of \$10,000 at time 0. How does the outlay enter the net present value at rate $i$?

- A) Multiplied by $v$, like the first year's return
- B) Multiplied by $(1+i)$, to carry it to time 1
- C) At its full amount, with nothing taken off
- D) Left out, as only the returns are discounted

## Explanation

An outlay at time 0 has $v^0 = 1$ and is not discounted. It enters at its full amount, as a negative cash flow.

**Why not the others**

- **A** discounts the outlay for a period, which understates the cost.
- **B** accumulates the outlay, which values it at time 1 while the returns are valued at time 0.
- **D** drops the cost. What is left is the present value of the returns alone.
