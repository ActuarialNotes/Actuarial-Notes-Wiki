---
id: "cas5-an-013"
exam: "Exam 5"
topic: "Loss Cost"
learning_objective: "Ratemaking"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Loss+Cost
  - Concepts/Complement+of+Credibility
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9a46c5d8603046ca737e7a8ae525eb5c8dbce1b16a3c2107c4f4e2836248e6a4
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12, Loss Costs of a Larger Related Group, pp.226-227 (PDF pp.238-239); desirable qualities, p.224 (PDF p.236), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-013.md
---

An insurer's data for its tile-setting contractors class has little credibility. The actuary proposes to use the loss costs of a separate, much larger class, carpentry contractors, as the complement of credibility. Carpentry's loss costs are not adjusted for any difference between the two classes.

Which evaluation of this complement is best supported?

- A) It is unbiased, because carpentry has far more data than tile setting
- B) It is unbiased, because both classes are made up of contractors with the same insurer
- C) It is likely biased upward, because a larger class always has higher loss costs
- D) It is likely biased in an unknown direction, but independent of the tile-setting data
- E) It is likely biased in an unknown direction, and dependent on the tile-setting data

## Explanation

The two classes differ in their exposure to loss, so carpentry's loss cost is probably not the tile setters' true expected loss cost. Nothing in the question says which is higher, so the direction of the bias is unknown.

Carpentry is a separate class, and its data contains none of the tile-setting experience. The complement is therefore independent of the observed data, which is an advantage over using a larger group that includes the subject class.

The answer is **D**.

**Why not the others**

- **A** mixes up two qualities. More data lowers the variance of the estimate, but a stable estimate of the wrong quantity is still biased.
- **B** is a reason the complement has a logical relationship to the tile setters' loss cost. It doesn't make the two loss costs equal.
- **C** confuses the size of a class with its cost per exposure.
- **E** would describe a larger group that contained the tile setters, such as all contractors.
