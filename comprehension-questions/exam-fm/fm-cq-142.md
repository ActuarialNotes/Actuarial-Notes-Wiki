---
id: "fm-cq-142"
exam: "Financial Mathematics"
topic: "Term of Loan"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Term+of+Loan
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:6fe72209d703927cb20ba9acc5ca2edda90bf940cec24c7173a8aa5c92521d95
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), term of an annuity, slide 3, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), level-payment loans, slide 6, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-142.md
---

A loan is repaid by a payment at the end of each month for 5 years. What is $n$, the term that goes into the loan formulas?

- A) 5, the number of years
- B) 12, the payments in a year
- C) 59, the gaps between the payments
- D) 60, the number of monthly periods

## Explanation

The term counts payment periods from the start of the loan to its last payment. The payments are monthly, so $n$ is 5 × 12 = 60.

**Why not the others**

- **A** counts years, but the payment period here is a month.
- **B** is the number of payments in one year, which gives the term only for a one-year loan.
- **C** counts from the first payment to the last. The term runs from the start of the loan, one period before the first payment.
