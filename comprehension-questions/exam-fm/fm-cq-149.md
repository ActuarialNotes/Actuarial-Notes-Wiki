---
id: "fm-cq-149"
exam: "Financial Mathematics"
topic: "Final Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Final+Payment
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:39f5b7ef91bf8fda4a71fba0b9a518d265194926ecc742713266e6d6b097139f
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 33, last payment as the balance with one period of interest, solutions PDF p.11, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-149.md
---

Just after its second-last payment a loan has a balance of \$200, and the rate is 10% per period. The last payment is made one period later. How much is it?

- A) \$180
- B) \$200
- C) \$220
- D) \$222.22

## Explanation

The last payment repays the balance left after the payment before it, with one period's interest: $X = \text{OB}_{t-1}(1+i)$. Here that is 200 × 1.10 = 220.

**Why not the others**

- **A** takes 10% off the balance. Interest is added over the period.
- **B** repays the balance with no interest for the period.
- **D** divides the balance by 0.90. One period's interest multiplies it by 1.10.
