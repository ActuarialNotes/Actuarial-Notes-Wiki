---
id: "fm-cq-262"
exam: "Financial Mathematics"
topic: "Redington Immunization"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Redington+Immunization
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c65e305ed1c5d0cdac54732c28408d569380e454a83d81b1f998f56a785d23e6
  sources:
    - "University of Notre Dame, Math 30610 (2024), chapter 7 notes, Redington immunization, PDF pp.25-26, sha256:68f70037736381385495a64a86bb7cb052a15bdfe020060c0aacfadb2d2c1022 — https://www3.nd.edu/~ajorza/courses/2024s-m30610/notes/lecture-chapter7.pdf"
    - "Texas Tech University, interest theory slides, chapter 11, Redington immunization, PDF pp.19-20, sha256:07ed0bcc80554b26c0f1e9aa45ac79393afeb8b50f12b3ee49801c2eaa63e1de — https://www.math.ttu.edu/hongwei/Slide-ch-11s.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-262.md
---

A position is Redington immunized at the current rate. How does its surplus behave as a function of the rate?

- A) It has a local minimum of zero at the current rate
- B) It has a local maximum of zero at the current rate
- C) It is zero at every rate, however far the rate moves
- D) It is positive at the current rate and zero elsewhere

## Explanation

The three conditions $S(i) = 0$, $S'(i) = 0$ and $S''(i) > 0$ make the surplus a local minimum of zero at the current rate. It does not fall below zero after a small change in either direction.

**Why not the others**

- **B** would need $S''(i) < 0$. A small change would then push the surplus below zero.
- **C** claims more than the conditions give. The surplus is zero at the current rate, and the protection is against small changes.
- **D** starts from the wrong value. The surplus is zero at the current rate.
