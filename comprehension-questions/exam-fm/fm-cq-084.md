---
id: "fm-cq-084"
exam: "Financial Mathematics"
topic: "Annuity Immediate"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Annuity+Immediate
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a4735ca799d95d696877053ab9101c11ca1ac8a4dfd02ad64de69053186e3452
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.12, monthly rate from an annual effective rate is (1+i)^(1/12) - 1, PDF p.121, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-084.md
---

Monthly payments are valued as an annuity-immediate, and the rate given is an effective annual rate of 6%. Which rate per month is used?

- A) $(1.06)^{1/12} - 1$, about 0.487%
- B) 6% divided by 12, which is 0.5%
- C) 6%, the annual rate as it is given
- D) $(1.06)^{12} - 1$, about 101.2%

## Explanation

The rate in the annuity factor is the effective rate for the period between payments. The monthly rate equivalent to an effective annual 6% is $j = (1.06)^{1/12} - 1 = 0.486755\%$.

**Why not the others**

- **B** divides the rate by 12, which is right for a nominal rate convertible monthly. An effective annual rate is converted with the 12th root.
- **C** applies a yearly rate to monthly periods.
- **D** compounds the wrong way. Raising to the 12th power turns a monthly rate into an annual one.
