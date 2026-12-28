---
id: "fm-an-153"
exam: "Financial Mathematics"
topic: "Decreasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Decreasing+Annuity
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a23528e1f0f3a6ab40b585c6494204553ecddaa33fc421bee637d03876f73c13
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-153.md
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
