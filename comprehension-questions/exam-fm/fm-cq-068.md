---
id: "fm-cq-068"
exam: "Financial Mathematics"
topic: "Nominal Interest Rate Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Interest+Rate+Convertible+m-thly
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9ef79223d45d3e605c56beb2aec06d94fd519f569c56a7d1e11603ee7b513371
  sources:
    - "Cudina, Even More on The Growth of Money (University of Texas at Austin lecture slides), limit of i(m) is the force of interest and i > i(m) > force > d(m) > d, PDF p.32, sha256:6591eba4d7ede26042c195a62720c4cfcc23bf86b8cc92bb452bec92601277da — https://web.ma.utexas.edu/users/mcudina/Sections1_10to12.pdf"
    - "Cudina, Even More on The Growth of Money (University of Texas at Austin lecture slides), i(m) = m[(1+i)^(1/m) - 1], PDF p.9, sha256:6591eba4d7ede26042c195a62720c4cfcc23bf86b8cc92bb452bec92601277da — https://web.ma.utexas.edu/users/mcudina/Sections1_10to12.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-068.md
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
