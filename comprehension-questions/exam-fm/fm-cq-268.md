---
id: "fm-cq-268"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "D"
points: 1
---

The estimate $P(i) \approx P(i_0)\left(\frac{1+i_0}{1+i}\right)^{D_{\text{mac}}(i_0)}$ moves a present value to a new rate by treating the cash flows as what?

- A) A single payment due at their plain average time
- B) A single payment due at the time of the last cash flow
- C) A single payment due at their modified duration
- D) A single payment due at their Macaulay duration

## Explanation

The estimate moves the present value to the new rate as if all the cash flows were one payment due at time $D_{\text{mac}}$. The factor $\left(\frac{1+i_0}{1+i}\right)^{t}$ is what revalues a single payment due at time $t$.

**Why not the others**

- **A** leaves out the weights. The exponent is the Macaulay duration, in which each time is weighted by present value.
- **B** uses the time of the last payment and ignores when the earlier ones fall.
- **C** uses the duration that belongs to the linear estimate, $P(i_0)\,[1 - (i - i_0)\,D_{\text{mod}}(i_0)]$.
