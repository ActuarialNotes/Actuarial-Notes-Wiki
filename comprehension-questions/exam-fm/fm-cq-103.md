---
id: "fm-cq-103"
exam: "Financial Mathematics"
topic: "Geometric Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Geometric+Increasing+Annuity
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:d787f0ad422c9e6ef74c361d7c69be165558aeb4aa6614922f34efda77622a1d
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.10, growth rate g gives the common ratio 1+g, PDF p.96, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.10, payments each 3% greater than the one before, PDF p.107, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-103.md
---

A pension's first payment is \$20,000, and its payments form a geometric increasing annuity with $g = 3\%$. How is each later payment found?

- A) The payment before it plus \$600
- B) The payment before it times 1.03
- C) The payment before it times 0.03
- D) The first payment plus \$600, in every year

## Explanation

The payments grow by the same percentage each period, so each payment is $(1+g) = 1.03$ times the one before.

**Why not the others**

- **A** adds the same amount each year, 3% of the first payment. That is an arithmetic increasing annuity.
- **C** multiplies by the growth rate alone, which leaves 3% of the previous payment.
- **D** allows one increase and then holds the payment level.
