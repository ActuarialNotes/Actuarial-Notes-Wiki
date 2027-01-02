---
id: "fm-cq-158"
exam: "Financial Mathematics"
topic: "Amortization"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Amortization
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa4636bc6fae55ba5f7939cf5567154135b00a969fda40059c731b5880b9608e
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), amortization schedule, slide 8, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), interest and principal in payment k, slide 9, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-158.md
---

A loan is amortized by level payments. As the loan goes on, what happens to the two parts of each payment?

- A) The interest and the principal repaid both stay the same
- B) The interest rises and the principal repaid falls
- C) The interest and the principal repaid both fall
- D) The interest falls and the principal repaid rises

## Explanation

The interest in a payment is $i$ times the outstanding balance at the start of its period. The balance falls with each payment, so the interest falls, and since $\text{PR}_t + I_t = K$ the principal repaid rises.

**Why not the others**

- **A** takes a level payment to mean a level split. Only the total stays the same.
- **B** has the two parts the wrong way round.
- **C** cannot hold, because the two parts add up to the same payment each time.
