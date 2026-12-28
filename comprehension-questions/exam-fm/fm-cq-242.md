---
id: "fm-cq-242"
exam: "Financial Mathematics"
topic: "Macaulay Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Macaulay+Duration
answer: "A"
points: 1
---

Every cash flow in a set is doubled and the rate stays the same. What happens to the Macaulay duration?

- A) It is unchanged, because each weight is the same
- B) It doubles, because each payment is twice as large
- C) It halves, because the present value has doubled
- D) It rises, because later payments gain the most weight

## Explanation

Each cash flow's weight is its present value as a share of the total. Doubling every cash flow doubles the numerator and the denominator of $D_{\text{mac}} = \frac{\sum_t t\,R_t\,(1+i)^{-t}}{\sum_t R_t\,(1+i)^{-t}}$, so the shares and the result stay the same.

**Why not the others**

- **B** doubles the numerator only. The present value in the denominator doubles too.
- **C** doubles the denominator only.
- **D** supposes the weights shift towards later payments. Every present value doubles, so every share is as it was.
