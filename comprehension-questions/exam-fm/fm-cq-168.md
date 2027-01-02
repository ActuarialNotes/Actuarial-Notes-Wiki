---
id: "fm-cq-168"
exam: "Financial Mathematics"
topic: "Amortization Schedule"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Amortization+Schedule
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2e226f3152c88c536afebbbf22393cc2177529bf3e77c80fee4fd2e7447555a6
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 4: Loans (Brigham Young University), Ik = i OBk-1, PDF p.6, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "SOA Exam FM Sample Solutions, Q329, PDF p.87: interest in the second payment is the balance before it times the rate, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-168.md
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
