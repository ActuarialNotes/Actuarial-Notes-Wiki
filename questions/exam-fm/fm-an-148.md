---
id: "fm-an-148"
exam: "Financial Mathematics"
topic: "Geometric Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Geometric+Increasing+Annuity
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a217bd94535af2ab1daec898852beed3c53bd2ac096489b78bac73be851c26d4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-148.md
---

A perpetuity's payments grow by 6% each period and are valued at an interest rate of 5% per period. What is its present value?

- A) The first payment divided by 0.01
- B) The first payment divided by 0.11
- C) The first payment divided by 1.05
- D) It has no finite value

## Explanation

The perpetuity formula $\frac{P}{i - g}$ needs $g < i$. When $g \ge i$ the payments' present values do not shrink, so their sum has no finite value.

**Why not the others**

- **A** divides by the gap between the two rates with its sign dropped.
- **B** adds the rates. The denominator $(i + r)$ is for payments that fall by $r$ each period.
- **C** is the present value of the first payment alone.
