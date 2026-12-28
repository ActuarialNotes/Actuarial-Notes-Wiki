---
id: "fm-an-154"
exam: "Financial Mathematics"
topic: "Decreasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Decreasing+Annuity
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:95527d9207e6b0d3ac0d88995a16d3491c086db49f0ab0de74b0392fb6cb027f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-154.md
---

Payments start at \$1,200 and fall by \$100 a year for 10 years, so the last is \$300. When they are split into a level annuity plus 100 times $(Da)_{\overline{10}|}$, what does the level annuity pay each year?

- A) \$200
- B) \$300
- C) \$1,100
- D) \$1,200

## Explanation

The level part is $P - nQ$, which is 1,200 - 10 × 100 = 200. The decreasing part pays 1,000, 900, ..., 100, and taking these from 1,200, 1,100, ..., 300 leaves 200 every year.

**Why not the others**

- **B** takes the last payment as the level part. The last payment already includes 100 from the decreasing part.
- **C** is $P - Q$, one step below the first payment.
- **D** takes the first payment as the level part, which leaves nothing for the decreasing part to add.
