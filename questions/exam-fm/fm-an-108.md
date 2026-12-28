---
id: "fm-an-108"
exam: "Financial Mathematics"
topic: "Variable Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Variable+Force+of+Interest
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8955b31bc95cbea50cb7de8e63f1d08a59f20d15811556e408b50c9f4802ce9c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-108.md
---

Under a force of interest that varies with time, the accumulation factor from time 1 to time 3 is 1.25. What is the value at time 1 of 1 due at time 3?

- A) 0.25
- B) 0.75
- C) 0.80
- D) 1.25

## Explanation

The present value at time $t_1$ of 1 due at time $t_2$ is the reciprocal of the accumulation factor between them, $\exp\left(-\int_{t_1}^{t_2} \delta_r\,dr\right)$. Here it is $\frac{1}{1.25} = 0.80$.

**Why not the others**

- **A** is the interest earned on 1 between the two times.
- **B** subtracts that interest from 1. A present value divides by the accumulation factor.
- **D** is the accumulation factor itself, which moves a value forward from time 1 to time 3.
