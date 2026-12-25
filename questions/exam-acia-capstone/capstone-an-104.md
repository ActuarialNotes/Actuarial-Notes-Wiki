---
id: "capstone-an-104"
exam: "Exam ACIA-CAPSTONE"
topic: "Current Value"
learning_objective: "A2. Financial mathematics"
difficulty: easy
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Current+Value
  - Concepts/Time+Value+of+Money+Equations
answer: "B"
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b96c4f7e5328983cca0068235e5d1539f60d3136acea8127c09e100d5e84ffb0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-104.md
---

An investor receives \$200 at time 1 and \$300 at time 3, and pays \$400 at time 6. Time is in years and the annual effective interest rate is 5%.

Calculate the current value of these cash flows at time 4.

- A) \$100.00
- B) \$183.71
- C) \$151.14
- D) \$202.54
- E) \$105.53

## Explanation

The current value at time 4 accumulates the earlier cash flows and discounts the later one:

$$
200(1.05)^3 + 300(1.05) - \frac{400}{1.05^2} = 231.53 + 315.00 - 362.81 = 183.71
$$

The answer is **B**.

**Why not the others**

- **A** adds the amounts and ignores interest.
- **C** is the present value at time 0, not the value at time 4.
- **D** is the accumulated value at time 6.
- **E** accumulates the two receipts correctly but multiplies the payment by ${}1.05^2$ instead of dividing by it.

Source: Finan, [*A Basic Course in the Theory of Interest and Derivatives Markets*](https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf), section 12, on equations of value and time diagrams.
