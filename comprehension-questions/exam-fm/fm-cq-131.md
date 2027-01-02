---
id: "fm-cq-131"
exam: "Financial Mathematics"
topic: "Geometric Progression"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Geometric+Progression
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:77f7fc598f666ff7826a7b3f75b288410e4bc73c5759493275586eb1e6d902cf
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), geometric annuities, slide 42, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-131.md
---

Payments grow at rate $g$ each period and are discounted at rate $i$ per period. Their present values form a geometric series with which common ratio?

- A) $(1+g)(1+i)$
- B) $\frac{1+i}{1+g}$
- C) $\frac{1+g}{1+i}$
- D) $(1+g)$

## Explanation

Each payment is $(1+g)$ times the one before and is discounted for one more period, a factor of $v = \frac{1}{1+i}$. The ratio is $(1+g)\,v = \frac{1+g}{1+i}$.

**Why not the others**

- **A** accumulates each payment where it should be discounted.
- **B** is the ratio turned upside down.
- **D** is the ratio of the payments themselves, before any discounting.
