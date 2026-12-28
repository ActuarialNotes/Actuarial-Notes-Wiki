---
id: "fm-an-193"
exam: "Financial Mathematics"
topic: "Final Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Final+Payment
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1021634f41d6bc3b65718af7a0f4a7b0f84d38f4ca6633eee9eb791c54597140
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-193.md
---

Payments of $K$ at the end of each year for as long as necessary give $n = 4.71$. Which pair of endings can the loan have?

- A) A 4th payment below $K$, or a 5th payment above $K$
- B) A 5th payment equal to $K$, or a 6th payment below $K$
- C) A 4th payment equal to $K$, or a 5th payment above $K$
- D) A 4th payment above $K$, or a 5th payment below $K$

## Explanation

The loan has as many full payments as the whole-number part of $n$, which is 4. The remainder is either added to the 4th payment, making it larger than $K$, or paid one year later as a 5th payment smaller than $K$.

**Why not the others**

- **A** has the two sizes the wrong way round.
- **B** allows a 5th full payment. Since $n$ is below 5, five full payments would overpay the loan.
- **C** stops at four payments of $K$, which leave a balance because $n$ is above 4.
