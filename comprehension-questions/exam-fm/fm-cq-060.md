---
id: "fm-cq-060"
exam: "Financial Mathematics"
topic: "Number of Periods"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Number+of+Periods
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:be44f3594226973e505165b9051ed31f0ba7f8700087e90803f1039d1bb1b5db
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.6, n = 13.71 deposits, 13 fall short so the 14th is required, PDF p.51, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Tavangar, Mathematics of Finance, 3.10 Number of Payments and Time, number of payments is always rounded up to the next whole number, §A and the note after the first example, sha256:8d37e03083695cae9095cc3a4948302bcbe05e168b6ebc36b86b761b5b316b06 — https://ecampusontario.pressbooks.pub/financemath/chapter/3-10-number-of-payments-and-time-formula-approach/"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-060.md
---

Level deposits are made at the end of each year, and solving for the number needed to reach a target gives $n = 8.31$. How many deposits does the fund need?

- A) 8
- B) 8.31
- C) 9
- D) 10

## Explanation

When the answer is not a whole number, a question that asks when a target is first reached takes the next whole period. After 8 deposits the fund is still short, so it needs 9.

**Why not the others**

- **A** rounds to the nearest whole number, which leaves the fund short of the target.
- **B** keeps the fraction. Deposits are made only at the end of each year, so their number is whole.
- **D** goes one deposit past the first one that reaches the target.
