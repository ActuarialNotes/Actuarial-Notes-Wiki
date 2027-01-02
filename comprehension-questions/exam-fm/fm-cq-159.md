---
id: "fm-cq-159"
exam: "Financial Mathematics"
topic: "Amortization"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Amortization
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:52ecdd470c295f5f9a01325c666fa7a142af3fdac526a9a8b90385615948d483
  sources:
    - "Cudina, Outstanding Loan Balances (University of Texas at Austin), extra payment and revised level payment, p.20, sha256:dcd4c81008c0b1744f79a12c6392b250a97eac21b2cd98be9fd4c098ed6180f5 — https://web.ma.utexas.edu/users/mcudina/Lecture3_6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-159.md
---

Partway through an amortized loan the borrower pays an extra amount, and the level payment is reset at the same rate. Which two things set the new payment?

- A) The balance then owed and the payments still to come
- B) The original loan amount and the payments still to come
- C) The balance then owed and the original number of payments
- D) The original loan amount less the total of all payments made

## Explanation

The loan continues from its outstanding balance at that time. The new level payment is that balance divided by the annuity factor for the number of payments still to be made.

**Why not the others**

- **B** starts again from the original loan, which ignores the principal already repaid.
- **C** counts payments that have already been made.
- **D** subtracts whole payments from the loan. Part of every payment was interest, so the balance is higher than that.
