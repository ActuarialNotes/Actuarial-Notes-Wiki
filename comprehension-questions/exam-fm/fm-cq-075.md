---
id: "fm-cq-075"
exam: "Financial Mathematics"
topic: "Nominal Discount Rate Convertible m-thly"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Discount+Rate+Convertible+m-thly
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:22775ac97517a6e09f854fb906ed79230ea0c7459d6671cb723e8860dc70efb2
  sources:
    - "Cudina, Even More on The Growth of Money (University of Texas at Austin lecture slides), i > i(m) > d(m) > d for i > 0 and m > 1, PDF p.26, sha256:6591eba4d7ede26042c195a62720c4cfcc23bf86b8cc92bb452bec92601277da — https://web.ma.utexas.edu/users/mcudina/Sections1_10to12.pdf"
    - "Cudina, Even More on The Growth of Money (University of Texas at Austin lecture slides), force of interest added to the ordering, PDF p.32, sha256:6591eba4d7ede26042c195a62720c4cfcc23bf86b8cc92bb452bec92601277da — https://web.ma.utexas.edu/users/mcudina/Sections1_10to12.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-075.md
---

For one effective annual rate above zero, how does $d^{(12)}$ compare with $i^{(12)}$?

- A) The two are equal at every rate
- B) $d^{(12)}$ is the larger of the two
- C) Either may be larger, depending on the rate
- D) $d^{(12)}$ is the smaller of the two

## Explanation

For $i > 0$ and $m > 1$ the measures are ordered $d < d^{(m)} < \delta < i^{(m)} < i$, so $d^{(12)}$ is below $i^{(12)}$. At $i = 6\%$ they are 5.813% and 5.841%.

**Why not the others**

- **A** treats the same frequency as making the rates equal. One is a rate of discount and the other a rate of interest, and the monthly rates differ by their product.
- **B** reverses the order. Every measure of discount is below every measure of interest.
- **C** makes the order depend on the rate. It holds for every effective rate above zero.
