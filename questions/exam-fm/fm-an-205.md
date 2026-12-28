---
id: "fm-an-205"
exam: "Financial Mathematics"
topic: "Loan Repayment Comparison"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Loan+Repayment+Comparison
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5594ddc98496176deaa103cac8375b0dcc47625e0f285dda5d67052139c51c24
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-205.md
---

A loan at rate $i$ is repaid by the sinking fund method, and the fund earns $j < i$. How does the total paid each period compare with the level payment that would amortize the loan at $i$?

- A) It is lower, because the fund's deposits earn interest as well
- B) It is the same, because the lender's rate has not changed
- C) It is lower, because only interest is paid to the lender
- D) It is higher, because the fund earns less than the loan costs

## Explanation

The total paid each period is $iL + L/s_{\overline{n}|j}$, the interest to the lender plus the deposit to the fund. It equals the amortization payment when $j = i$. With $j < i$ the deposits must be larger, so the sinking fund method costs more each period.

**Why not the others**

- **A** is right that the deposits earn interest, but they earn it at a rate below the loan's.
- **B** holds only when the fund earns the loan's rate.
- **C** leaves out the deposits, which are paid on top of the interest.
