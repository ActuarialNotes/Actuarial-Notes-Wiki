---
id: "fm-cq-078"
exam: "Financial Mathematics"
topic: "Cash Flow"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Cash+Flow
answer: "D"
points: 1
---

A project has cash flows at times 1, 2 and 3. How is the set valued at a rate of interest?

- A) The amounts are added as they stand, with no discounting
- B) The amounts are added, and the total is discounted one period
- C) The inflows are discounted, and the outflows are left out
- D) Each amount is moved to one date, and the results are added

## Explanation

A set of cash flows is valued by moving each cash flow to one date and adding. At time 0 this is $\text{PV} = \sum_t C_t\,v^t$, with each cash flow discounted for its own time.

**Why not the others**

- **A** gives the total of the amounts. Amounts at different times have different values at a rate of interest.
- **B** discounts every amount by the same factor, although the three fall at different times.
- **C** drops the outflows. They are counted as negative cash flows and discounted like the others.
