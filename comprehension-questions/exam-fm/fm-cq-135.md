---
id: "fm-cq-135"
exam: "Financial Mathematics"
topic: "Loans"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Loans
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:efafde433830f4f97d5c746194a3ac096674e3356a68a9011ce25b2e431c5a40
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), outstanding balance, slide 14, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-135.md
---

Just after a payment partway through a loan, which amount is the outstanding balance?

- A) The loan amount less the total of all payments made so far
- B) The total of the payments still due, with no discounting
- C) The value at that date of the payments still due
- D) The loan amount less the total of interest paid so far

## Explanation

By the prospective method, the outstanding balance is the present value at that time of the payments still to be made, at the loan's rate. The retrospective method gives the same amount: the loan accumulated to that time, less the accumulated value of the payments already made.

**Why not the others**

- **A** leaves out interest. The retrospective method accumulates both the loan and the payments.
- **B** includes interest that has not yet been earned.
- **D** takes interest off the loan. Paying interest does not reduce the amount owed.
