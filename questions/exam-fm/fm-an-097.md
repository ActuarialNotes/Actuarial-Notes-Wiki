---
id: "fm-an-097"
exam: "Financial Mathematics"
topic: "Equation of Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Equation+of+Value
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a0c10b447e7619813bf135dc80c4a34673885a51ba8097e0c18c0fba5debaf57
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-097.md
---

Under compound interest at one rate, every comparison date gives the same answer. Which change can make the answer depend on the date chosen?

- A) Interest is simple rather than compound
- B) The unknown is a time rather than a payment
- C) The date chosen is after the last payment
- D) The date chosen is a date other than time 0

## Explanation

Under simple interest each payment earns interest from its own date, and the answer can depend on the comparison date. Under compound interest, moving the date multiplies both sides by the same power of $(1+i)$, so nothing changes.

**Why not the others**

- **B** changes how the equation is solved, by logarithms in place of division. The comparison date still does not matter.
- **C** is an accumulated value equation. It is the present value equation with both sides multiplied by the same factor.
- **D** assumes that only time 0 is safe. Under compound interest any date gives the same answer.
