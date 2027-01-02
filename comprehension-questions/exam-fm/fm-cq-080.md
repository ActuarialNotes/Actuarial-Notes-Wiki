---
id: "fm-cq-080"
exam: "Financial Mathematics"
topic: "Annuities"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Annuities
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0ff787ff5adfb798488784aa67e0ac200c29007cff35a4bc4ae6dc7d0ad04e52
  sources:
    - "SOA, Notation and terminology used for Exam FM, Current Value, PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-080.md
---

An annuity-immediate of 8 yearly payments is valued at time 3, just after the third payment. How are its payments treated?

- A) All eight are discounted to time 3
- B) All eight are accumulated to time 3
- C) Three are accumulated and five are discounted
- D) Three are discounted and five are accumulated

## Explanation

On a date inside the term, the payments already made are accumulated and the payments still to come are discounted. At time 3 the value is $s_{\overline{3}|} + a_{\overline{5}|}$ per unit of payment.

**Why not the others**

- **A** treats time 3 as a date before the first payment. Three payments have already been made by then.
- **B** treats time 3 as the end of the term. Five payments are still to come.
- **D** reverses the two groups. A payment already made is carried forward, and a payment to come is brought back.
