---
id: "fm-cq-153"
exam: "Financial Mathematics"
topic: "Drop Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Drop+Payment
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:06153982ad78414f57571e30571c8903f1333184e9a3fd4b66f22303f46796f1
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), loan terminology, slide 3, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), annuity-due payment times, slide 12, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-153.md
---

A loan's regular payments are made at the start of each period, at times 0 to $m-1$, and are followed by a drop payment. When is the drop payment made?

- A) Time $m-1$, with the last regular payment
- B) Time $m-1$, replacing the last regular payment
- C) Time $m$, one period after the last regular payment
- D) Time $m+1$, two periods after the last regular payment

## Explanation

The last regular payment is at time $m-1$, and the drop payment comes one period after it, at time $m$. The equation of value is $L = K\,\ddot{a}_{\overline{m}|i} + X\,v^{m}$.

**Why not the others**

- **A** is the timing of a balloon payment, which is added to the last regular payment.
- **B** removes a regular payment. All $m$ of them are made in full.
- **D** is the time that applies when the regular payments are at the end of each period, at times 1 to $m$.
