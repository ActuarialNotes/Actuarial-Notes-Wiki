---
id: "fm-an-044"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a82671c80e053399a9964c9d387958741f389dc4bf394e621963e0b6dbc20b34
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-044.md
---

At an effective rate of interest $i$ per period, what does $v = \frac{1}{1+i}$ measure?

- A) The interest earned on 1 over one period
- B) The value in one period of 1 invested now
- C) The value now of 1 payable in one period
- D) The interest paid at the start of a period on 1

## Explanation

$v$ is the present value of 1 payable one period from now. It carries a value at the end of a period back to the start, so $(1+i)\,v = 1$.

**Why not the others**

- **A** is the rate of interest $i$ itself.
- **B** is the accumulation factor $(1+i)$, which moves a value forward in time. $v$ moves it back.
- **D** is the rate of discount $d$, and $v = 1 - d$.
