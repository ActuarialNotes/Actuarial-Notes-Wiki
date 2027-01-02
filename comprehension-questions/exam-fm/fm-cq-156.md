---
id: "fm-cq-156"
exam: "Financial Mathematics"
topic: "Balloon Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Balloon+Payment
answer: "B"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:125743fb59aa574483e798c12ea49f8614637b36eb13eded5fa57b36f90a33f7
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), loan terminology, slide 3, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 232, balloon payment a year after the last level payment, questions PDF p.96, sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-156.md
---

A loan is repaid by full payments of $K$ for as long as possible, and after nine the remainder is too small for a tenth. The borrower leaves the 9th payment at $K$ and pays the remainder, with a period's interest, at time 10. What is the payment at time 10?

- A) A balloon payment, larger than $K$
- B) A drop payment, smaller than $K$
- C) A balloon payment, smaller than $K$
- D) A drop payment, larger than $K$

## Explanation

A remainder paid one period after the last full payment is a drop payment, and it is smaller than $K$. A balloon payment is made with the last full payment and is larger than $K$.

**Why not the others**

- **A** would be made at time 9, as part of the 9th payment.
- **C** cannot happen. A balloon payment contains a full payment of $K$ plus the remainder.
- **D** cannot happen. If the remainder with interest were $K$ or more, another full payment could be made.
