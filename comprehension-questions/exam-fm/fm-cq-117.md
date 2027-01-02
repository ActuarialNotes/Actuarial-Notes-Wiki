---
id: "fm-cq-117"
exam: "Financial Mathematics"
topic: "Payment Amount"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payment+Amount
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:22f06c381f18dd30e435bd1b3d4264650931b8a2a274484bebb957e0d2ccad40
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 161, exponent 40 - 15 + 1 for the 15th of 40 payments, solutions PDF p.42, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), interest and principal in payment k, slide 9, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-117.md
---

A loan is repaid by 60 level payments of $P$. The principal repaid in the 25th payment is $\text{PR}_{25} = P\,v^{x}$. What is $x$?

- A) 24
- B) 25
- C) 35
- D) 36

## Explanation

The exponent is $n - k + 1$, the number of payments left when the $k$th payment itself is counted. Here it is 60 - 25 + 1 = 36.

**Why not the others**

- **A** is the number of payments made before the 25th.
- **B** is the payment's own number.
- **C** is 60 - 25, which leaves the 25th payment out of those left.
