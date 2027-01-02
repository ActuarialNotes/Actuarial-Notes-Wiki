---
id: "fm-cq-110"
exam: "Financial Mathematics"
topic: "Decreasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Decreasing+Annuity
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e693f03ed46ac3e3f35e9c60bdd31046b27692eadc060c5d6da8e1d28d0bedd
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8, (Da) + (Ia) = (n+1) times the annuity-immediate, PDF p.68, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-110.md
---

The payments 1, 2, ..., 10 and the payments 10, 9, ..., 1 are both made at the ends of years 1 to 10. Their combined present value, $(Ia)_{\overline{10}|} + (Da)_{\overline{10}|}$, is which multiple of $a_{\overline{10}|}$?

- A) 10
- B) 11
- C) 20
- D) 55

## Explanation

In every year the two payments add to 11, so together they are a level annuity of 11 and $(Ia)_{\overline{n}|} + (Da)_{\overline{n}|} = (n+1)\,a_{\overline{n}|}$.

**Why not the others**

- **A** uses $n$ where the yearly total is $n + 1$.
- **C** adds the largest payment of each stream. The two largest payments fall in different years.
- **D** is the total of one stream, 1 + 2 + ... + 10, with no discounting.
