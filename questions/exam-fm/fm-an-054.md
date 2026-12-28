---
id: "fm-an-054"
exam: "Financial Mathematics"
topic: "Accumulated Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Accumulated+Value
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7b79eb280c5b810ae6a352dc7c7d33362be180247a0a9bf95e965c5bee7e9e68
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-054.md
---

All the cash flows in a set are paid by time $n$, and their present value at time 0 is $P$. At an effective rate $i$ per period, what is their accumulated value at time $n$?

- A) $P\,v^n$
- B) $P\,(1 + ni)$
- C) $P\,(1+i)^n$
- D) $P\left[(1+i)^n - 1\right]$

## Explanation

The accumulated value at time $n$ equals the present value at time 0 multiplied by $(1+i)^n$.

**Why not the others**

- **A** discounts again. $v^n$ moves a value back $n$ periods, and $P$ is already at time 0.
- **B** grows $P$ at simple interest for $n$ periods.
- **D** is the interest earned on $P$ over $n$ periods, without $P$ itself.
