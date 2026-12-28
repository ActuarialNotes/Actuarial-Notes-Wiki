---
id: "fm-an-046"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7c0dc931141c0008d96cb966a38293f648290b924b9a7d947fd6a99a17adc66c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-046.md
---

The discount factor for one month is $v_m$. Which expression is the discount factor for one year?

- A) $v_m \times 12$
- B) $v_m / 12$
- C) $(v_m)^{1/12}$
- D) $(v_m)^{12}$

## Explanation

A discount factor for one period gives the factor for a period $n$ times as long by raising it to the power $n$. A year is 12 months, so the annual discount factor is $(v_m)^{12}$.

**Why not the others**

- **A** adds the months up. Twelve factors each just under 1 would sum to more than 1, and a discount factor is below 1 when interest is positive.
- **B** divides as though the factor were a nominal rate being converted.
- **C** goes the wrong way: the 12th root turns an annual factor into a monthly one.
