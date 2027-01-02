---
id: "fm-cq-114"
exam: "Financial Mathematics"
topic: "Continuous Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Continuous+Annuity
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:730d86ade1dc83d57822dcfb97ebd9c6d9ca406e7f408139377680a39c0eb91a
  sources:
    - "Hartman, Theory of Interest Lecture 1: The Growth of Money (Brigham Young University), constant force of interest, slide 36, and rate of discount, slide 26, sha256:578000d3339c0d03ac85cb1bc53369432a213ec462cac4ca2c063c218b6d9b33 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture1.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), continuous annuities, slide 40, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-114.md
---

Interest is 5% effective a year. In $\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta}$, what is $\delta$?

- A) $\ln(1.05)$
- B) 0.05
- C) $\frac{0.05}{1.05}$
- D) $e^{0.05} - 1$

## Explanation

The force of interest is $\delta = \ln(1+i) = \ln(1.05)$, about 0.04879.

**Why not the others**

- **B** is $i$ itself. Dividing by $i$ gives the annuity-immediate, whose payments are made at the end of each year.
- **C** is the rate of discount $d$, which belongs to payments at the start of each year.
- **D** converts the wrong way. $e^{\delta} - 1$ turns a force of interest into an effective rate.
