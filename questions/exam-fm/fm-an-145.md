---
id: "fm-an-145"
exam: "Financial Mathematics"
topic: "Arithmetic Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Arithmetic+Increasing+Annuity
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:400a8bf70b26c69d24504eafd88a76672ea0aa93f5d43eec87cdf8710bcde38e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-145.md
---

The increasing annuity-immediate pays 1, 2, ..., $n$ at the ends of periods 1 to $n$. Which level annuity of 1 appears in the numerator of the formula for its present value $(Ia)_{\overline{n}|}$?

- A) The annuity-due, $\ddot{a}_{\overline{n}|}$
- B) The annuity-immediate, $a_{\overline{n}|}$
- C) The accumulated annuity-due, $\ddot{s}_{\overline{n}|}$
- D) The accumulated annuity-immediate, $s_{\overline{n}|}$

## Explanation

The formula is $(Ia)_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - n v^n}{i}$. The numerator uses the annuity-due even though the payments are made at the end of each period.

**Why not the others**

- **B** is the natural guess for payments at the end of each period, and it understates the value.
- **C** belongs to the accumulated value, $(Is)_{\overline{n}|} = \frac{\ddot{s}_{\overline{n}|} - n}{i}$.
- **D** is an accumulated value, and the accumulated value's formula uses $\ddot{s}_{\overline{n}|}$.
