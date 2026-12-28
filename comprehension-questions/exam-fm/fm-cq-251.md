---
id: "fm-cq-251"
exam: "Financial Mathematics"
topic: "Spot Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Spot+Rate
answer: "A"
points: 1
---

A 3-year bond with annual coupons is priced from the spot rates $s_1$, $s_2$ and $s_3$. At which rate is the coupon paid at time 1 discounted?

- A) At $s_1$, the rate for the coupon's own date
- B) At $s_2$, the rate for the middle payment date
- C) At $s_3$, the rate for the bond's full term
- D) At the mean of $s_1$, $s_2$ and $s_3$ together

## Explanation

A set of cash flows is valued by discounting each one at the rate for its own time, $\text{PV} = \sum_t \frac{C_t}{(1+s_t)^t}$. The coupon at time 1 is discounted at $s_1$.

**Why not the others**

- **B** uses the rate for a payment at time 2.
- **C** applies the rate for the bond's term to every payment. Only the payment at time 3 is discounted at $s_3$.
- **D** replaces the three rates with one. Each payment keeps the rate for its own date.
