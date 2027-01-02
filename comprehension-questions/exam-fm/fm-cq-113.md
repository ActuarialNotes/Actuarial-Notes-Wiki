---
id: "fm-cq-113"
exam: "Financial Mathematics"
topic: "Continuous Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Continuous+Annuity
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:162c971002ea4678146044b4272bacdab90d9ed579aaa6463aa60def024be6bf
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), continuous annuities, slide 40, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), perpetuities, slide 25, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-113.md
---

Payments flow at a rate of 1 per year forever, at a constant force of interest $\delta$, where $i$ is the effective annual rate and $d$ the rate of discount. What is their present value?

- A) $\frac{1}{i}$
- B) $\frac{1}{d}$
- C) $\delta$
- D) $\frac{1}{\delta}$

## Explanation

As $n \to \infty$, $v^n$ tends to 0 in $\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta}$, which leaves $\bar{a}_{\overline{\infty}|} = \frac{1}{\delta}$.

**Why not the others**

- **A** is the value of 1 paid at the end of each year forever.
- **B** is the value of 1 paid at the start of each year forever.
- **C** is the rate itself. The present value is its reciprocal.
