---
id: "fm-an-186"
exam: "Financial Mathematics"
topic: "Term of Loan"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Term+of+Loan
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b172e237f23163052bffd59a7f47fc8d5e4b1d17c5914408f0b315216db53206
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-186.md
---

A \$10,000 loan charges 1% a month, and the borrower pays \$100 at the end of each month. What happens to the loan?

- A) It is never repaid, because each payment covers interest only
- B) It is repaid in 100 months, because 100 payments total \$10,000
- C) It is repaid in over 100 months, because interest slows it down
- D) It is repaid by a smaller last payment a month after the others

## Explanation

The interest each month is 1% of \$10,000, which is \$100. The payment equals the interest. When $K \le iL$ the payments repay no principal, and the loan is never repaid.

**Why not the others**

- **B** divides the loan by the payment, which ignores interest altogether.
- **C** supposes the balance falls slowly. It stays at \$10,000 after every payment.
- **D** describes how a loan ends when $n$ is not a whole number. Here the balance never falls, so there is no last payment.
