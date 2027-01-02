---
id: "fm-cq-170"
exam: "Financial Mathematics"
topic: "Refinancing"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Refinancing
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:26d42418a12d5e741c8aff2a4c552226104c521e78cd79eb763f2767ed754c55
  sources:
    - "SOA Exam FM Sample Solutions, Q369, PDF p.97: first interest portion is the refinanced balance times the new rate, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 4: Loans (Brigham Young University), refinancing, PDF p.37, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-170.md
---

A loan charging 5% a year is refinanced at 7% a year when its balance is \$100,000. How much interest is in the first annual payment of the new loan?

- A) \$2,000
- B) \$5,000
- C) \$6,000
- D) \$7,000

## Explanation

The new loan's amount is the old loan's balance, and it is repaid at its own rate $j$. The interest in the first new payment is $j\,\text{OB}_t$, which is 7% of 100,000 = 7,000.

**Why not the others**

- **A** applies the difference between the two rates.
- **B** applies the old rate, which stops applying once the old loan is repaid.
- **C** applies the average of the two rates.
