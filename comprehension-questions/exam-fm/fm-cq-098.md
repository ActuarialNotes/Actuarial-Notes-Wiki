---
id: "fm-cq-098"
exam: "Financial Mathematics"
topic: "Level Payment Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Level+Payment+Annuity
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7779bdbab1bdc9306335a4bbbcfca2603c0f3be45cf477f40fe49300d76efbb6
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.2, FV = P times the accumulated value factor, PDF p.11, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-098.md
---

A saver makes $n$ equal deposits at the end of each period at rate $i$ and wants a fund of $\text{AV}$ just after the last one. Which expression gives each deposit?

- A) $\frac{\text{AV}}{s_{\overline{n}|i}}$
- B) $\frac{\text{AV}}{a_{\overline{n}|i}}$
- C) $\text{AV} \times s_{\overline{n}|i}$
- D) $\frac{\text{AV}}{n}$

## Explanation

Deposits of $K$ accumulate to $K\,s_{\overline{n}|i}$ at the time of the last deposit. Setting this equal to $\text{AV}$ and dividing by the factor gives $K = \frac{\text{AV}}{s_{\overline{n}|i}}$.

**Why not the others**

- **B** divides by the present value factor. That gives the payment that repays a loan of this amount, valued one period before the first payment.
- **C** multiplies by the factor. That is the fund built by deposits of $\text{AV}$ each.
- **D** ignores interest. The deposits earn interest, so each can be smaller than an equal share of the target.
