---
id: "fm-cq-074"
exam: "Financial Mathematics"
topic: "Nominal Discount Rate Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Discount+Rate+Convertible+m-thly
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1ebb3c8ed049c84df55df8f0dc92df04382927183828f1605baba2b684344955
  sources:
    - "Cudina, Even More on The Growth of Money (University of Texas at Austin lecture slides), limit of d(m) is the force of interest and i > i(m) > force > d(m) > d, PDF p.32, sha256:6591eba4d7ede26042c195a62720c4cfcc23bf86b8cc92bb452bec92601277da — https://web.ma.utexas.edu/users/mcudina/Sections1_10to12.pdf"
    - "Cudina, Even More on The Growth of Money (University of Texas at Austin lecture slides), d(m) = m[1 - (1-d)^(1/m)], PDF p.23, sha256:6591eba4d7ede26042c195a62720c4cfcc23bf86b8cc92bb452bec92601277da — https://web.ma.utexas.edu/users/mcudina/Sections1_10to12.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-074.md
---

The effective annual rate is fixed and positive. What happens to the equivalent $d^{(m)}$ as $m$ grows without bound?

- A) It rises towards the force of interest
- B) It falls towards the force of interest
- C) It rises towards the effective rate of interest
- D) It falls towards the effective rate of discount

## Explanation

The measures are ordered $d < d^{(m)} < \delta$, and $d^{(m)}$ rises to the force of interest $\delta$ as $m$ grows. At $i = 6\%$, $d = 5.660\%$, $d^{(12)} = 5.813\%$ and $\delta = 5.827\%$.

**Why not the others**

- **B** is how the nominal rate of interest $i^{(m)}$ behaves. It approaches $\delta$ from above.
- **C** has the right direction and overshoots. $d^{(m)}$ stays below $\delta$, which is below $i$.
- **D** reverses the direction. $d^{(m)}$ equals $d$ at $m = 1$ and moves up from it.
