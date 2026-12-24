---
id: "f1gb-an-002"
exam: "Exam F1GB"
topic: "Waiver of Premium"
learning_objective: "Product design"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Waiver+of+Premium
answer: "B"
points: 1
---

A disabled plan member's group life insurance of \$80,000 is on waiver of premium and ends in two years. Each year, a disabled member dies with probability 5% and recovers with probability 12%. A member who recovers leaves the waiver. Death claims are paid at the end of the year, and interest is 4%.

What reserve does the insurer hold for the waiver?

- A) \$6,640
- B) \$6,916
- C) \$7,320
- D) \$7,359
- E) \$7,544

## Explanation

The member is still disabled at the start of the second year with probability ${}1 - 0.05 - 0.12 = 0.83$.

$$80{,}000\left(\frac{0.05}{1.04} + \frac{0.83 \times 0.05}{1.04^2}\right) = 6{,}916$$

The answer is **B**.

**Why not the others**

- **A** is 83% of \$8,000. It applies the probability of staying disabled to both years and ignores interest.
- **C** leaves out interest.
- **D** uses 0.95 for the second year. It allows for death and forgets recovery.
- **E** gives both years the full 5% death rate, as if everyone alive at the start were still on waiver in the second year.

Source: figures calculated from the facts given.
