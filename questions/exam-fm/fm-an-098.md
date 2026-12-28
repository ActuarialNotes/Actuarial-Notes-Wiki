---
id: "fm-an-098"
exam: "Financial Mathematics"
topic: "Fund Accumulation"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Fund+Accumulation
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f244daee505c30a6ff4da0817fdf1657ad03331d28c6f6363e97f686e27e0b9d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-098.md
---

A fund earns interest, and money is paid in and taken out over several years. What is its balance at the end?

- A) The deposits less the withdrawals, with no interest added
- B) The deposits less the withdrawals, each discounted back to time 0
- C) The interest earned to that date, without the deposits
- D) The deposits less the withdrawals, each accumulated to that date

## Explanation

The balance is the accumulated value of the deposits minus the accumulated value of the withdrawals, $\text{AV}_n = \sum_{t \le n} C_t\,(1+i)^{n-t}$, where $C_t$ is negative for a withdrawal.

**Why not the others**

- **A** counts the money paid in and out and leaves out the interest the balance earns.
- **B** is the present value of the fund's cash flows. The balance is a value at the end, so each amount is moved forward.
- **C** is only the growth. The balance also holds the deposits themselves.
