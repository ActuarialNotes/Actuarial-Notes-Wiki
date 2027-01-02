---
id: "fm-cq-083"
exam: "Financial Mathematics"
topic: "Annuity Immediate"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Annuity+Immediate
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:af1da2fc1ce45e276e5a80c253f4a027dd01a776f8d56128353601aa27de33f4
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.2, the last payment of 1 enters the accumulated value without interest, PDF p.9, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "SOA, Notation and terminology used for Exam FM, accumulated value of an annuity-immediate, PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-083.md
---

The factor $s_{\overline{n}|}$ gives the value of $n$ end-of-period payments of 1 on which date?

- A) One period before the first payment
- B) The date of the first payment
- C) The date of the last payment
- D) One period after the last payment

## Explanation

$s_{\overline{n}|}$ is the accumulated value at the time of the last payment. That payment is made on the valuation date and earns no interest.

**Why not the others**

- **A** is the date at which $a_{\overline{n}|}$ gives the present value.
- **B** is one period after the date of $a_{\overline{n}|}$, with $n - 1$ payments still to come.
- **D** adds a period of interest that the last payment has not earned at the date of $s_{\overline{n}|}$.
