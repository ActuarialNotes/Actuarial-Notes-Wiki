---
id: "fm-cq-141"
exam: "Financial Mathematics"
topic: "Interest"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Interest
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1cbce12f84ea94d2b58984f01c19a0ac0a2aae57521e726d82a1ac9149d7b5d5
  sources:
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 343, interest-only loan, questions PDF p.145, sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 125, balance unchanged while payments equal the interest, solutions PDF p.35, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), amortization schedule, slide 8, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-141.md
---

Two \$20,000 loans charge the same rate. The first pays only interest each period and repays the principal at the end, and the second is repaid by level payments. How does the interest paid each period behave?

- A) It is constant on both, because the rate is the same
- B) It falls on both, because every payment reduces the balance
- C) It is constant on the first and falls on the second
- D) It falls on the first and is constant on the second

## Explanation

When only interest is paid, the whole principal stays owing, so each period's interest is the principal times the rate. Under level payments each payment repays some principal, so the balance falls and the interest on it falls with it.

**Why not the others**

- **A** looks only at the rate. Interest is the rate times the balance, and the second loan's balance falls.
- **B** supposes the first loan's payments repay principal. They pay interest only, so its balance does not move.
- **D** has the two loans the wrong way round.
