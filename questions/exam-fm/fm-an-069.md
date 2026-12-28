---
id: "fm-an-069"
exam: "Financial Mathematics"
topic: "Future Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Future+Value
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:4eac852b9c781500739dce5f4a75ccd349ba9bf8ad6d030806b44769773f9e40
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-069.md
---

An amount $C$ earns $i_1$ a year for 3 years and then $i_2$ a year for 2 years. What is its future value after 5 years?

- A) $C(1+i_1+i_2)^5$
- B) $C(1+i_1)^3 + C(1+i_2)^2$
- C) $C(1+i_1)^3(1+i_2)^2$
- D) $C(1+i_2)^5$

## Explanation

The amount is accumulated at the first rate to the date of the change, and that value is accumulated at the new rate from there. This gives $C(1+i_1)^3(1+i_2)^2$.

**Why not the others**

- **A** adds the two rates and applies the total for all 5 years.
- **B** accumulates $C$ twice and adds, as though it had been invested in two places.
- **D** applies the second rate for the whole term.
