---
id: "fm-cq-065"
exam: "Financial Mathematics"
topic: "Variable Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Variable+Force+of+Interest
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0b660c992e0bb30d566c6eed1f58bfb70bc44392be65b3b3973d70db7b76eef9
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.1, value at time s is k a(s)/a(t), PDF p.21, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.6, a(t) as the exponential of the integrated force, PDF p.77, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-065.md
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
