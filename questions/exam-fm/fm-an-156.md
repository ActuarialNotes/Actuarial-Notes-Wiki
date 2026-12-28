---
id: "fm-an-156"
exam: "Financial Mathematics"
topic: "Continuous Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Continuous+Annuity
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d0bfe3cdc186cf8c5ef2e932faaaa656e70b6a56a134245563f9275d70547d29
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-156.md
---

Payments flow at a rate of 1 per year forever, at a constant force of interest $\delta$, where $i$ is the effective annual rate and $d$ the rate of discount. What is their present value?

- A) $\frac{1}{i}$
- B) $\frac{1}{d}$
- C) $\delta$
- D) $\frac{1}{\delta}$

## Explanation

As $n \to \infty$, $v^n$ tends to 0 in $\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta}$, which leaves $\bar{a}_{\overline{\infty}|} = \frac{1}{\delta}$.

**Why not the others**

- **A** is the value of 1 paid at the end of each year forever.
- **B** is the value of 1 paid at the start of each year forever.
- **C** is the rate itself. The present value is its reciprocal.
