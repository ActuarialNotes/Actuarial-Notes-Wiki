---
id: "fm-cq-126"
exam: "Financial Mathematics"
topic: "Non-level Annuities"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Non-level+Annuities
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5a15e2d2e4dd6c4a28e0ed1819adb00d299af381c2e8422ca807bc1a1f64348f
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), annuity-immediate, slide 4, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), annuity values at other times, slide 20, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-126.md
---

One layer of a payment stream pays \$50 at times 8, 9 and 10. At which time does 50 times $a_{\overline{3}|}$ give its value?

- A) Time 0
- B) Time 7
- C) Time 8
- D) Time 10

## Explanation

An annuity-immediate formula gives a piece's value one period before its first payment, which is time 7. That value is then discounted by $v^7$ to reach time 0.

**Why not the others**

- **A** skips the second step. The factor $a_{\overline{3}|}$ discounts only within the piece.
- **C** is the piece's first payment, where the annuity-due factor gives its value.
- **D** is the piece's last payment, where the accumulated value factor applies.
