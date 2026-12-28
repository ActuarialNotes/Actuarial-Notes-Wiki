---
id: "fm-an-174"
exam: "Financial Mathematics"
topic: "Geometric Progression"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Geometric+Progression
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:04fce8e185200e51901cc84edab86853034170d626b00c306a8b9df96ef7d576
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-174.md
---

Payments grow at rate $g$ each period and are discounted at rate $i$ per period. Their present values form a geometric series with which common ratio?

- A) $(1+g)(1+i)$
- B) $\frac{1+i}{1+g}$
- C) $\frac{1+g}{1+i}$
- D) $(1+g)$

## Explanation

Each payment is $(1+g)$ times the one before and is discounted for one more period, a factor of $v = \frac{1}{1+i}$. The ratio is $(1+g)\,v = \frac{1+g}{1+i}$.

**Why not the others**

- **A** accumulates each payment where it should be discounted.
- **B** is the ratio turned upside down.
- **D** is the ratio of the payments themselves, before any discounting.
