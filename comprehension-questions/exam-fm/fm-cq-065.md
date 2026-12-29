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
