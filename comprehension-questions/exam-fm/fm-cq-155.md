---
id: "fm-cq-155"
exam: "Financial Mathematics"
topic: "Balloon Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Balloon+Payment
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a60023e2d653df1fc487b327c1386609850f32c9f5eb019a5a66faf25204d657
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 337, regular payment plus the remaining balance, solutions PDF p.89, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-155.md
---

On a loan at 8% a year, nine full payments of \$1,500 would leave \$1,250 owing just after the ninth. How much is the ninth payment if it is made large enough to clear the loan?

- A) \$2,750
- B) \$2,850
- C) \$2,970
- D) \$3,000

## Explanation

When the loan ends with a balloon payment, the remainder is added to the last full payment at the time of that payment. The ninth payment is 1,500 + 1,250 = 2,750.

**Why not the others**

- **B** adds a year's interest to the remainder. Interest is added only when the remainder is paid a year later.
- **C** adds a year's interest to the whole payment, though it is made at the time the \$1,250 is measured.
- **D** is twice the regular payment. The remainder is less than a full payment, so the total is less than that.
