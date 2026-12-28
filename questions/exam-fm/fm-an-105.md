---
id: "fm-an-105"
exam: "Financial Mathematics"
topic: "Time Value of Money Equations"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Time+Value+of+Money+Equations
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a87307ed9cc335caed7e72879feb86dd9f9b1864d29e37ae5bdcd649ae8db4c7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-105.md
---

A value at time 7 is needed at time 4, at an effective rate $i$ per period. What is it multiplied by?

- A) $(1+i)^3$
- B) $v^3$
- C) $v^4$
- D) $v^7$

## Explanation

A value is moved $k$ periods earlier by multiplying it by $v^k$, where $v = \frac{1}{1+i}$. From time 7 to time 4 is 3 periods earlier, so the factor is $v^3$.

**Why not the others**

- **A** moves the value 3 periods later, to time 10.
- **C** uses the target time as the number of periods. The number of periods is the gap between the two times.
- **D** moves the value all the way back to time 0.
