---
id: "fm-cq-051"
exam: "Financial Mathematics"
topic: "Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Force+of+Interest
answer: "D"
points: 1
---

A fund earns a constant force of interest of 5% a year. By what factor does a deposit grow in one year?

- A) $\ln 1.05$
- B) $e^{-0.05}$
- C) 1.05
- D) $e^{0.05}$

## Explanation

Under a constant force of interest $\delta$, the accumulation factor over $t$ years is $e^{\delta t}$. One year at $\delta = 0.05$ multiplies a deposit by $e^{0.05} = 1.05127$.

**Why not the others**

- **A** is the force of interest equivalent to an effective rate of 5%. It converts in the other direction and is a rate, where the question asks for a growth factor.
- **B** is the discount factor for one year, which gives a present value.
- **C** uses $\delta$ as though it were an annual effective rate. The effective rate is $i = e^{\delta} - 1 = 5.127\%$.
