---
id: "fm-cq-164"
exam: "Financial Mathematics"
topic: "Payment Period"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payment+Period
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1d0c94bd83945575026e3a705ae274e890a8ac742a15570901a7f3c5f308cffa
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), payment and interest periods that differ, slide 32, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-164.md
---

Payments are made at the end of every 5 years, and the effective annual rate is $i$. What is the effective rate for one payment period?

- A) $i \times 5$
- B) $(1+i)^5 - 1$
- C) $(1+i)^{1/5} - 1$
- D) $i / 5$

## Explanation

Each 5 years is one payment period, and the equivalent rate gives the same accumulation over that time. One unit grows to $(1+i)^5$ in 5 years, so the rate is $(1+i)^5 - 1$.

**Why not the others**

- **A** multiplies the rate by 5, which leaves out the interest earned on interest.
- **C** is the rate for one-fifth of a year.
- **D** divides the rate as though the period were shorter than a year and the rate were nominal.
