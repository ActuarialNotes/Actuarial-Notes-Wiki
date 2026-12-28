---
id: "fm-an-079"
exam: "Financial Mathematics"
topic: "Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Convertible+m-thly
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:65b03eedf5e435f48381ce788b9bce1beb9a2249b10a8be3c1d2f96b1636e286
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-079.md
---

The rate per conversion period is 3% per half-year, and payments are monthly. Which equation gives the effective rate $j$ per month?

- A) $j = 0.03 / 6$
- B) $(1+j)^6 = 1.03$
- C) $(1+j)^{12} = 1.03$
- D) $(1+j)^2 = 1.03$

## Explanation

A rate $j$ per period gives $(1+j)^k - 1$ over $k$ periods. A half-year is 6 months, so the monthly rate satisfies $(1+j)^6 = 1.03$.

**Why not the others**

- **A** shares the 3% equally over the 6 months, which ignores the interest that each month's interest earns.
- **C** uses 12, the number of months in a year, for a rate that covers half a year.
- **D** uses 2, the number of half-years in a year.
