---
id: "fm-cq-162"
exam: "Financial Mathematics"
topic: "Loan Repayment Comparison"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Loan+Repayment+Comparison
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:57f4d6bc604f2376317134f4f7bfcf911e577b0c515fa8da22cda777abe58ff0
  sources:
    - "Cudina, Loan Repayment Methods (University of Texas at Austin), total payment under the sinking fund method, p.28, sha256:e180909b9222b51e22216ca96a1f5cce8e0295d87e5d059626a50a312a70c241 — https://web.ma.utexas.edu/users/mcudina/Lecture5_2and3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-162.md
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
