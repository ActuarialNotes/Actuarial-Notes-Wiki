---
id: "fm-an-169"
exam: "Financial Mathematics"
topic: "Non-level Annuities"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Non-level+Annuities
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d58ebbb3816dd65b1fdc194f14840af7d5a38663ecff7b1d85a501cfffa63b83
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-169.md
---

One layer of a payment stream pays \$50 at times 8, 9 and 10. At which time does 50 times $a_{\overline{3}|}$ give its value?

- A) Time 0
- B) Time 7
- C) Time 8
- D) Time 10

## Explanation

An annuity-immediate formula gives a piece's value one period before its first payment, which is time 7. That value is then discounted by $v^7$ to reach time 0.

**Why not the others**

- **A** skips the second step. The factor $a_{\overline{3}|}$ discounts only within the piece.
- **C** is the piece's first payment, where the annuity-due factor gives its value.
- **D** is the piece's last payment, where the accumulated value factor applies.
