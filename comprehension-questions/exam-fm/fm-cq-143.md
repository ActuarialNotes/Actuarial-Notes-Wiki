---
id: "fm-cq-143"
exam: "Financial Mathematics"
topic: "Term of Loan"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Term+of+Loan
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9cdb0129fddfff5abdb51166dca25bd78f6e4fb65187726cb7d491c9e0ba1292
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), level-payment loans, slide 6, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), payments at or below the interest due, slide 33, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 125, balance unchanged while payments equal the interest, solutions PDF p.35, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-143.md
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
