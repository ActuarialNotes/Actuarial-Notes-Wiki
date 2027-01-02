---
id: "fm-cq-150"
exam: "Financial Mathematics"
topic: "Final Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Final+Payment
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:fcf61c3238af40a9e3aecf723d3a8359c7f3404d07f808e76cf2538d5dc7a010
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), loan terminology, slide 3, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-150.md
---

Payments of $K$ at the end of each year for as long as necessary give $n = 4.71$. Which pair of endings can the loan have?

- A) A 4th payment below $K$, or a 5th payment above $K$
- B) A 5th payment equal to $K$, or a 6th payment below $K$
- C) A 4th payment equal to $K$, or a 5th payment above $K$
- D) A 4th payment above $K$, or a 5th payment below $K$

## Explanation

The loan has as many full payments as the whole-number part of $n$, which is 4. The remainder is either added to the 4th payment, making it larger than $K$, or paid one year later as a 5th payment smaller than $K$.

**Why not the others**

- **A** has the two sizes the wrong way round.
- **B** allows a 5th full payment. Since $n$ is below 5, five full payments would overpay the loan.
- **C** stops at four payments of $K$, which leave a balance because $n$ is above 4.
