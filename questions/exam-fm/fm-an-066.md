---
id: "fm-an-066"
exam: "Financial Mathematics"
topic: "Accumulation Function"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Accumulation+Function
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b0cec00508d757f69e5fbe1205574278227f433af82d6a2a220b91472d0aef79
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-066.md
---

An amount is invested at time 2 in a fund with accumulation function $a(t)$. What is it multiplied by to give its value at time 5?

- A) $a(5)$
- B) $a(5) / a(2)$
- C) $a(5) - a(2)$
- D) $a(3)$

## Explanation

The accumulation factor from time $s$ to a later time $t$ is $a(t)/a(s)$, the value at time $t$ of 1 invested at time $s$. From time 2 to time 5 it is $a(5)/a(2)$.

**Why not the others**

- **A** is the growth from time 0 to time 5, which includes two years before the amount was invested.
- **C** subtracts where the factor divides. $a(5) - a(2)$ is the interest earned between the two times on 1 invested at time 0.
- **D** measures 3 years from time 0. The growth from time 2 to time 5 need not be the same.
