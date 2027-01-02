---
id: "fm-cq-165"
exam: "Financial Mathematics"
topic: "Payment Period"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payment+Period
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9b6ba8e9fecc07d15c99336f75279fe06e724490a76f383c8b0508c076566c19
  sources:
    - "Hartman, Theory of Interest Lecture 1: The Growth of Money (Brigham Young University), nominal rates of interest, slide 29, sha256:578000d3339c0d03ac85cb1bc53369432a213ec462cac4ca2c063c218b6d9b33 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture1.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), payment and interest periods that differ, slide 32, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-165.md
---

A loan has monthly payments. Which quoted rate is divided by 12 to give the rate per month?

- A) An effective annual rate of 6%
- B) A nominal rate of 6% convertible semiannually
- C) A nominal rate of 6% convertible monthly
- D) A nominal rate of 6% convertible quarterly

## Explanation

Only a nominal rate convertible monthly is divided by 12, because its conversion dates are the payment dates. It gives 0.5% a month.

**Why not the others**

- **A** is converted by a root: the monthly rate is $(1.06)^{1/12} - 1$, a little under 0.5%.
- **B** is 3% per half-year, and the monthly rate is $(1.03)^{2/12} - 1$.
- **D** is 1.5% per quarter, and the monthly rate is $(1.015)^{4/12} - 1$.
