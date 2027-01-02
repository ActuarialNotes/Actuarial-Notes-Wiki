---
id: "fm-cq-144"
exam: "Financial Mathematics"
topic: "Term of Loan"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Term+of+Loan
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e14a6854a02db1650e370ff348f8e9ce6592f3ab9641ef8f4f606fb00b53b3fc
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), loan terminology, slide 3, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-144.md
---

Solving the loan equation for the number of payments gives $n = 23.4$, and the loan ends with a drop payment. How many payments are made in all?

- A) 23, with the last one larger than the rest
- B) 24, with the last smaller than the rest
- C) 24, with the last larger than the rest
- D) 24, with every payment the same size

## Explanation

The loan has as many full payments as the whole-number part of $n$, which is 23. A drop payment is a smaller payment made one period later, so there are 24 payments in all.

**Why not the others**

- **A** describes a balloon payment, where the remainder is added to the 23rd payment.
- **C** mixes the two endings. A last payment made one period later is smaller than the regular payment.
- **D** would need $n$ to be exactly 24.
