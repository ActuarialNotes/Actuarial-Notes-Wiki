---
id: "fm-cq-115"
exam: "Financial Mathematics"
topic: "Payment Amount"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payment+Amount
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:69c79d884d6b4ce3aa43d9602463fcfcd5dc4bf1c1b9f49c18640ee3f6a1fbaf
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), level-payment loans, slide 6, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), interest and principal in payment k, slide 9, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-115.md
---

A loan is repaid by level payments at the end of each period. At the loan's interest rate, the present value of those payments equals which amount?

- A) The sum of all the payments
- B) The amount of the loan
- C) The total interest charged
- D) The loan plus one period's interest

## Explanation

A loan amount equals the present value of its level payments at the loan's rate, $L = P\,a_{\overline{n}|i}$. Dividing the loan by the annuity factor gives the payment.

**Why not the others**

- **A** is the undiscounted total, which is more than the loan when interest is positive.
- **C** is the amount by which the payments' total exceeds the loan.
- **D** is the loan's value one period later. The annuity-immediate factor values the payments one period before the first of them.
