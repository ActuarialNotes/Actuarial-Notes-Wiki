---
id: "fm-cq-163"
exam: "Financial Mathematics"
topic: "Payment Period"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payment+Period
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:cb11372c32644c5f68b56d9dab0f58f6aa1ae7940d419c3580d4a3b2cf723b1f
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), payment and interest periods that differ, slide 32, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), annuities payable m times a year, slide 35, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-163.md
---

An annuity pays at the end of each quarter for 10 years. Which rate and which $n$ belong in $a_{\overline{n}|}$?

- A) The effective quarterly rate and $n = 40$
- B) The effective annual rate and $n = 40$
- C) The effective quarterly rate and $n = 10$
- D) The effective annual rate and $n = 10$

## Explanation

Annuity formulas work in the interval between payments. The rate is the effective rate per quarter, and $n$ is the number of quarters, 4 × 10 = 40.

**Why not the others**

- **B** counts quarters but discounts each one at a full year's rate.
- **C** uses the quarterly rate but counts years, which values 10 payments only.
- **D** values 10 annual payments, a different annuity.
