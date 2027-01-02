---
id: "fm-cq-152"
exam: "Financial Mathematics"
topic: "Drop Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Drop+Payment
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:796649be8b7054ca97937d26742c775344c8bf4ddf713bc7dc81315613423c88
  sources:
    - "Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 380, 23 full payments and X at time 24, solutions PDF p.100, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-152.md
---

A loan has $m$ full payments at the end of each period and then a drop payment $X$. In the equation of value at time 0, which factor multiplies $X$?

- A) $v^{m}$
- B) $v^{m+1}$
- C) $v^{m+2}$
- D) $(1+i)^{m+1}$

## Explanation

The $m$ full payments are made at times 1 to $m$, and the drop payment one period later, at time $m+1$. The equation of value is $L = K\,a_{\overline{m}|i} + X\,v^{m+1}$.

**Why not the others**

- **A** places $X$ with the last full payment, which is where a balloon payment is made.
- **C** places $X$ two periods after the last full payment.
- **D** has the right time but accumulates. A payment at time $m+1$ is discounted to time 0.
