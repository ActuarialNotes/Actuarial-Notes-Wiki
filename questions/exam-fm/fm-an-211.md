---
id: "fm-an-211"
exam: "Financial Mathematics"
topic: "Amortization Schedule"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Amortization+Schedule
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fcfa1ec72e3fa3aa2e3392176e7d37eb5512aa2ffe25b7ca811a42c6beb76a91
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-211.md
---

In the row for payment 2 of a loan, on which amount is the interest charged?

- A) The balance just after payment 1
- B) The balance just after payment 2
- C) The loan amount at time 0
- D) The amount of payment 2

## Explanation

Interest is charged on the balance at the start of the period, $I_t = i\,\text{OB}_{t-1}$. For payment 2 that is the balance just after payment 1.

**Why not the others**

- **B** is the balance after payment 2 has already reduced it. That balance is the last entry of the row.
- **C** is right for payment 1 only, since $\text{OB}_0 = L$.
- **D** is the amount being divided into interest and principal.
