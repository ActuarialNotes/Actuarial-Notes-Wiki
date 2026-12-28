---
id: "fm-cq-252"
exam: "Financial Mathematics"
topic: "Spot Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Spot+Rate
answer: "B"
points: 1
---

The one-year forward rates for the next two years are $f_0 = 4\%$ and $f_1 = 6\%$. What is the 2-year spot rate?

- A) It is 4%, the rate for the first year alone
- B) It is between 4% and 6%, a mean of the two
- C) It is 6%, the rate for the second year alone
- D) It is 10%, the two yearly rates added up

## Explanation

Investing for $n$ years at the $n$-year rate accumulates to the same amount as investing one year at a time at the one-year forward rates, so $(1+s_2)^2 = (1+f_0)(1+f_1)$. This makes $(1+s_2)$ the geometric mean of 1.04 and 1.06, and $s_2$ is just under 5%.

**Why not the others**

- **A** is $f_0$, which equals the 1-year rate $s_1$.
- **C** is the forward rate for the second year alone. The 2-year rate covers both years.
- **D** is roughly the growth over the two years together. The rate is annual.
