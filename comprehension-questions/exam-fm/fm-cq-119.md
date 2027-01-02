---
id: "fm-cq-119"
exam: "Financial Mathematics"
topic: "Level Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Level+Annuity
answer: "B"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c97dd9719a5807ec61ceef0df6211df0ed6d663b84c88aef38d8c66daaac9714
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), annuity-immediate, slide 4, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-119.md
---

The equation $a_{\overline{10}|i} = 7.5$ is solved by trial, and a rate of 5% gives a factor above 7.5. Which way should the next trial rate move?

- A) Down, because a lower rate gives a lower factor
- B) Up, because a higher rate gives a lower factor
- C) Down, because the price is below the total paid
- D) Either way, because the factor depends only on the term

## Explanation

A higher rate gives a lower $a_{\overline{n}|i}$. The factor at 5% is too high, so the rate must rise.

**Why not the others**

- **A** has the relationship reversed. A lower rate discounts the payments less and raises the factor.
- **C** reasons from the price being below the total paid. That is true at any positive rate and does not point to a direction.
- **D** leaves the rate out of the factor, which depends on both $n$ and $i$.
