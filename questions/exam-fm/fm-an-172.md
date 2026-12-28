---
id: "fm-an-172"
exam: "Financial Mathematics"
topic: "Arithmetic Progression"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Arithmetic+Progression
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e3a0209010811fcc97a8a67c9d2435fd26c61cf6ed585bac69445aafbe85bd96
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-172.md
---

A lease pays \$1,000 at the end of year 1 and \$50 more each year. It is valued as a level annuity plus 50 times the increasing annuity whose payments are 1, 2, ..., $n$. What must the level annuity pay?

- A) \$950
- B) \$1,000
- C) \$1,050
- D) \$1,100

## Explanation

Fifty times the increasing annuity already pays \$50 with the first payment, so the level part is $P - Q$, which is 1,000 - 50 = 950. The $k$th payment is 950 plus 50 times $k$.

**Why not the others**

- **B** counts the first increase twice. The first payment would be \$1,050.
- **C** adds the increase to the first payment where it should be taken off.
- **D** adds two increases to the first payment.
