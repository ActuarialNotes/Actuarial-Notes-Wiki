---
id: "capstone-an-009"
exam: "Exam ACIA-CAPSTONE"
topic: "Joint Probability Density Function"
learning_objective: "A1. Probability"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Joint+Probability+Density+Function
  - Concepts/Independent+Random+Variables
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:52b2a32abb9151e6390c39d5e6b0ded26c1ad686ea3b656267fd56094f4e6be8
  sources:
    - "Siegrist (randomservices.org), Joint Distributions, sha256:2192ffa7b60a3d5e969c74398a7c539483ce8d4e484febd66b251b19897f1f98 — https://www.randomservices.org/random/dist/Joint.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-009.md
---

Each option is a joint density of two losses $X$ and $Y$, equal to 0 outside the region given. In which option are $X$ and $Y$ independent?

- A) $f(x,y) = x + y$ for ${}0 < x < 1$, ${}0 < y < 1$
- B) $f(x,y) = 8xy$ for ${}0 < x < y < 1$
- C) $f(x,y) = 4xy$ for ${}0 < x < 1$, ${}0 < y < 1$
- D) $f(x,y) = 24xy$ for $x > 0$, $y > 0$, $x + y < 1$
- E) $f(x,y) = 1.5(x^2 + y^2)$ for ${}0 < x < 1$, ${}0 < y < 1$

## Explanation

Two continuous variables are independent when the joint density is the product of the marginal densities everywhere. That takes two things: the formula splits into a function of $x$ times a function of $y$, and the range of one variable doesn't depend on the other.

In **C** the marginal densities are $f_X(x) = 2x$ and $f_Y(y) = 2y$ on $(0,1)$, and their product is ${}4xy$ on the whole square. The answer is **C**.

**Why not the others**

- **A** and **E** are defined on a square, but a sum of a term in $x$ and a term in $y$ doesn't split into a product.
- **B** has a formula that splits, but its region is a triangle. Knowing that $Y$ is 0.2 limits $X$ to values below 0.2.
- **D** has a formula that splits, but $x + y < 1$ ties the range of one loss to the size of the other.
