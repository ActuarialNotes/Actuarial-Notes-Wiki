---
id: "fm-cq-167"
exam: "Financial Mathematics"
topic: "Amortization Schedule"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Amortization+Schedule
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7022b13fe608d1096e459c0ad28fd425394e442a3858c7ff6aad3028cd82d4c8
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 4: Loans (Brigham Young University), principal repaid grows by (1 + i), PDF p.9; example, PDF p.8, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-167.md
---

A loan is repaid by level annual payments at 5%. One payment repays \$400 of principal. How much principal does the next payment repay?

- A) \$20
- B) \$380
- C) \$400
- D) \$420

## Explanation

With level payments, each principal repaid is $(1+i)$ times the one before it. The next payment repays 400 × 1.05 = 420.

**Why not the others**

- **A** is 5% of \$400, the increase and not the new amount.
- **B** lowers the principal repaid by 5%. It is the interest that falls from payment to payment.
- **C** keeps the principal repaid level. The payment is level, but its split changes.
