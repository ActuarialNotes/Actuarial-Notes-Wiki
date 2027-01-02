---
id: "fm-cq-124"
exam: "Financial Mathematics"
topic: "Non-level Annuities"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Non-level+Annuities
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:957669388868133f3d1fb7bb26748ad43f624a0f58e1e13d636f6c3471a6acb9
  sources:
    - "Hartman, Theory of Interest Lecture 2: Equations of Value and Yield Rates (Brigham Young University), net present value as a sum of discounted cash flows, slide 12, sha256:a7b119088fd01ca00a8f684539d89c334ac8252a495b0e318f3c9443d118fadc — https://hartman.byu.edu/docs/274Files/Stat274_Lecture2.pdf"
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), other non-level annuities, slide 60, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-124.md
---

Payments of \$500, \$200 and \$800 fall at the ends of years 1, 2 and 3 and follow no pattern. How can their present value be found?

- A) Discount the \$1,500 total from the end of year 3
- B) Value a level annuity of the \$500 average
- C) It cannot be found without a pattern
- D) Discount each payment by itself, then add

## Explanation

Any stream of payments can be valued by discounting each payment individually, $\text{PV} = \sum_t C_t\,v^t$.

**Why not the others**

- **A** treats every payment as made at the end of year 3. The earlier payments are discounted for less time.
- **B** moves money between years. The value depends on when each amount is paid.
- **C** mistakes the shortcut for the method. A pattern only supplies a formula in place of the sum.
