---
id: "fm-an-111"
exam: "Financial Mathematics"
topic: "Nominal Interest Rate Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Nominal+Interest+Rate+Convertible+m-thly
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2e774a9dfdddd24563e306579f0b24fa300a2499753979b78ddbe1b9d086de53
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-111.md
---

The effective annual rate is fixed at 6%. What happens to the equivalent nominal rate $i^{(m)}$ as $m$ rises from 2 to 12 and beyond?

- A) It falls, towards the force of interest
- B) It rises, towards the effective rate
- C) It is unchanged, as the effective rate is fixed
- D) It falls, towards a limit of zero

## Explanation

For a fixed effective rate $i > 0$, $i^{(m)}$ falls as $m$ rises and tends to the force of interest $\delta = \ln(1+i)$. At 6% it is 5.913% for $m = 2$ and 5.841% for $m = 12$, and the limit is 5.827%.

**Why not the others**

- **B** reverses the direction. The nominal rate equals the effective rate at $m = 1$ and moves away from it as $m$ rises.
- **C** holds the nominal rate fixed. What is fixed is the growth over a year, and reaching it with more conversions takes a lower nominal rate.
- **D** has the right direction and no floor. The nominal rate stays above $\delta$.
