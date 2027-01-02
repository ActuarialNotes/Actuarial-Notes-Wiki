---
id: "fm-cq-132"
exam: "Financial Mathematics"
topic: "Geometric Progression"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Geometric+Progression
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:cec75a22502e7e9dd8b71a8ed88a04506b11414c46e5157dae7bca11a642f04d
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), geometric annuities, slide 42, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-132.md
---

A first payment $P$ grows by 3% a year. Which expression is the fifth payment?

- A) $P(1 + 4 \times 0.03)$
- B) $P(1 + 5 \times 0.03)$
- C) $P(1.03)^5$
- D) $P(1.03)^4$

## Explanation

The first payment is $P$, with no growth yet, so the fifth payment follows four increases and is $P(1.03)^4$.

**Why not the others**

- **A** adds 3% of $P$ four times. A constant amount added each year is an arithmetic progression.
- **B** adds a constant amount and counts five increases.
- **C** raises the ratio to the payment's number, which is one increase too many.
