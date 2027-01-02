---
id: "fm-cq-171"
exam: "Financial Mathematics"
topic: "Refinancing"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Refinancing
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:208ffc63fce421824f122b4c46e5d71ab6f74368e0a21a3b901391b7e73b04be
  sources:
    - "SOA, Notation and terminology used for Exam FM, Refinanced loans, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 4: Loans (Brigham Young University), refinancing, PDF p.37, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-171.md
---

A loan at rate $i$ is refinanced at rate $j$ just after a payment. At which rate are the old loan's remaining payments valued to give the amount of the new loan?

- A) $i$, since the amount is what the old loan still owes
- B) $j$, since the new loan is repaid at that rate
- C) The lower of the two, since the borrower picks the cheaper
- D) The average of the two, since both loans are involved

## Explanation

The new loan's amount is the old loan's outstanding balance. That balance is what is owed under the old loan, so it is the present value of the remaining old payments at the old rate $i$.

**Why not the others**

- **B** gives the present value of the old payments at the new rate, which is not the amount owed. The rate $j$ applies from the new loan's first payment.
- **C** lets the borrower choose the rate. The amount owed is fixed by the old loan.
- **D** blends the two rates, but only the old loan determines its own balance.
