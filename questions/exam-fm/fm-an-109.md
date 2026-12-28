---
id: "fm-an-109"
exam: "Financial Mathematics"
topic: "Variable Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Variable+Force+of+Interest
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:126f5f2d9edf0e465b5b60744e8c78dfcacbce2e72aef02df5f6bd9f5fc2d181
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-109.md
---

The force of interest is $\delta_t$, and a deposit made at time 2 is valued at time 5. Over which interval is $\delta_t$ integrated?

- A) From time 0 to time 2
- B) From time 0 to time 3
- C) From time 0 to time 5
- D) From time 2 to time 5

## Explanation

An amount invested at time $t_1$ grows by time $t_2$ by the factor $\exp\left(\int_{t_1}^{t_2} \delta_r\,dr\right)$. The deposit is in the fund from time 2 to time 5, so the integral runs over that interval.

**Why not the others**

- **A** covers the years before the deposit was made, when it earned nothing.
- **B** has the right length of 3 years and the wrong years. The force of interest differs from one time to another, so the interval must be the one the deposit is invested for.
- **C** gives $a(5)$, the growth of a deposit made at time 0. It includes two years in which this deposit was not yet invested.
