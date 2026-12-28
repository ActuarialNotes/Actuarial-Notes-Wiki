---
id: "fm-an-063"
exam: "Financial Mathematics"
topic: "Compound Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Compound+Interest
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cce12b25d17cadd8d773225ef4dfd7fa219a2ad51a2c904d61babf5ecc1040bb
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-063.md
---

A deposit earns compound interest at effective rate $i$ per period and nothing is withdrawn. How does the interest credited change from one period to the next?

- A) It stays level, as the rate is $i$ in every period
- B) It falls, as the rate applies to a shrinking balance
- C) It rises by the same amount in every period
- D) It rises by the factor $(1+i)$ every period

## Explanation

The interest credited in period $n$ is $P\,i\,(1+i)^{n-1}$. Each period's interest is $(1+i)$ times the interest of the period before.

**Why not the others**

- **A** takes a level rate for a level amount. The rate $i$ applies to a balance that grows.
- **B** has the balance shrinking. With interest added each period, the balance grows.
- **C** describes a constant step. The step itself grows, because each period's interest is a fixed multiple of the last.
