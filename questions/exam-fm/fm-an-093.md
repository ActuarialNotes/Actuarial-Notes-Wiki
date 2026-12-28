---
id: "fm-an-093"
exam: "Financial Mathematics"
topic: "Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Force+of+Interest
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a77fd4a2942f96eb66e18b4c9e87ee1f4bae1ba9a278dd8b990dfc38e5b61943
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-093.md
---

Money earns compound interest at a constant effective rate. How does the force of interest behave as time passes?

- A) It is the same at every moment
- B) It falls as the balance grows
- C) It rises as the balance grows
- D) It is zero between interest dates

## Explanation

Under compound interest at an effective rate $i$, the force of interest is the same at every moment and is written $\delta$, with $\delta = \ln(1+i)$.

**Why not the others**

- **B** is what happens under simple interest, where $\delta_t = \frac{i}{1+it}$ falls as $t$ grows.
- **C** confuses the amount of interest with its rate. The interest earned each year rises with the balance, but the rate of growth per unit of the balance does not change.
- **D** treats interest as arriving only on set dates. The force of interest is a rate of growth at each moment.
