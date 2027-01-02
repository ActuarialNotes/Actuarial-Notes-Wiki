---
id: "fm-cq-140"
exam: "Financial Mathematics"
topic: "Interest"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Interest
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9239e93fdee9587590423ea1cdbb0f5d9177c7b0d169ba8b63e8d694c75a874d
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), level-payment loans, slide 6, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-140.md
---

A \$10,000 loan charges 5% a year. Just after a payment, \$4,000 is still owed. How much interest is in the next payment of \$1,000, made a year later?

- A) \$50
- B) \$200
- C) \$500
- D) \$1,000

## Explanation

The interest due in a period is the rate times the balance at the start of the period, $I_t = i \cdot \text{OB}_{t-1}$. Here that is 5% of \$4,000, which is \$200. The other \$800 of the payment repays principal.

**Why not the others**

- **A** takes 5% of the payment. Interest is charged on the balance owed.
- **C** takes 5% of the original loan. That is the interest in the first period only, before any principal is repaid.
- **D** treats the whole payment as interest and leaves nothing to repay principal.
