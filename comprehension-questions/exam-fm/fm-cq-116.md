---
id: "fm-cq-116"
exam: "Financial Mathematics"
topic: "Payment Amount"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payment+Amount
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:93c53910e8ecf73447e4ff3d02ee9a14beabb19feef37e38c3ba2dbbc62fecc7
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), interest and principal in payment k, slide 9, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 33, principal repayments form a geometric sequence, solutions PDF p.11, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-116.md
---

In a level-payment loan at 5% per period, one payment repays \$100 of principal. How much principal does the next payment repay?

- A) \$95
- B) \$100
- C) \$105
- D) \$110.25

## Explanation

The principal portions of successive level payments grow by the factor $(1+i)$ each period, so the next one is 100 × 1.05 = 105.

**Why not the others**

- **A** makes the principal portion shrink. The interest portion is the one that falls.
- **B** holds the principal portion level. The whole payment is level, but its split changes.
- **D** applies the growth twice, which gives the payment after the next.
