---
id: "fm-cq-089"
exam: "Financial Mathematics"
topic: "Perpetuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Perpetuity
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e1a0fae906a0ae1d19528ee5dceed116920cc74cba9119bdf276408857eb36e2
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.4, present value P/i, PDF p.36, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-089.md
---

At 5%, \$100 is paid at the end of each year forever. What is the stream worth today?

- A) \$5
- B) \$100
- C) \$2,000
- D) An infinite amount

## Explanation

A perpetuity-immediate of 1 per period has present value $a_{\overline{\infty}|} = \frac{1}{i}$. For \$100 a year at 5% it is $\frac{100}{0.05} = 2{,}000$.

**Why not the others**

- **A** multiplies the payment by the rate, where the formula divides by it.
- **B** counts a single payment.
- **D** assumes that endless payments have endless value. Each later payment is discounted more heavily, $v^n$ tends to 0, and the sum is finite.
