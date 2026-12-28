---
id: "fm-an-115"
exam: "Financial Mathematics"
topic: "Effective Discount Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Effective+Discount+Rate
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9fee7908610b71187c1883d9a95ac797f5f1092eb5b13826ef418bb2d9ae3546
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-115.md
---

At an effective discount rate $d$ a year, which is the present value of 1 due in 3 years?

- A) $(1 - 3d)$
- B) $(1+d)^{-3}$
- C) $(1-d)^{-3}$
- D) $(1-d)^3$

## Explanation

Under compound discount, the present value of 1 due in $t$ periods is $v^t = (1-d)^t$. For 3 years it is $(1-d)^3$.

**Why not the others**

- **A** takes off three years of discount at once, without compounding.
- **B** discounts with $d$ as though it were a rate of interest. The discount factor is $v = 1 - d$.
- **C** is the accumulation factor over 3 years, the reciprocal of the present value.
