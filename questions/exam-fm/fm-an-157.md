---
id: "fm-an-157"
exam: "Financial Mathematics"
topic: "Continuous Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Continuous+Annuity
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e681581674e675b8219c4902fb329678e29fea5085156f903871e3fad058089a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-157.md
---

Interest is 5% effective a year. In $\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta}$, what is $\delta$?

- A) $\ln(1.05)$
- B) 0.05
- C) $\frac{0.05}{1.05}$
- D) $e^{0.05} - 1$

## Explanation

The force of interest is $\delta = \ln(1+i) = \ln(1.05)$, about 0.04879.

**Why not the others**

- **B** is $i$ itself. Dividing by $i$ gives the annuity-immediate, whose payments are made at the end of each year.
- **C** is the rate of discount $d$, which belongs to payments at the start of each year.
- **D** converts the wrong way. $e^{\delta} - 1$ turns a force of interest into an effective rate.
