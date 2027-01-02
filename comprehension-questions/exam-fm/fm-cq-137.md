---
id: "fm-cq-137"
exam: "Financial Mathematics"
topic: "Principal"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Principal
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:abb420fe38af22281d224392a785bfaa0699a50e590708453eebbed77078aa00
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), amortization schedule, slide 8, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), interest and principal in payment k, slide 9, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-137.md
---

A loan is repaid by level payments. How does the part of each payment that repays principal change from one payment to the next?

- A) It rises, because the interest part shrinks
- B) It stays the same, because the payments are level
- C) It falls, because less principal is left to repay
- D) It falls, because interest takes more of each payment

## Explanation

Interest is charged each period on the outstanding balance, which falls with each payment. The interest is $i$ times a smaller balance, so more of each level payment repays principal.

**Why not the others**

- **B** carries the level total over to its parts. The payment is level, but its split changes.
- **C** ties the repayment to the balance left. The falling balance lowers the interest, and that raises the repayment.
- **D** has the interest moving the wrong way. It falls as the balance falls.
