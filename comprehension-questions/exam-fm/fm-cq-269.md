---
id: "fm-cq-269"
exam: "Financial Mathematics"
topic: "1st-Order Macaulay Approximation"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/1st-Order+Macaulay+Approximation
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:39907570aabc870070e150974b494a1abdae858aba9ee553a64d09ccc4a7fab8
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 4, single cash flow remark, PDF p.7; annuity example (4.4), PDF p.7, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, first-order Macaulay approximation, p.28, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-269.md
---

For which of these does the first-order Macaulay estimate give exactly the true present value at the new rate?

- A) A 10-year bond bought at par
- B) A 10-year zero-coupon bond
- C) A 10-year level annuity
- D) A level perpetuity-immediate

## Explanation

A single payment due at time $t$ has $D_{\text{mac}} = t$, so for a single payment the estimate is exact. A zero-coupon bond is a single payment.

**Why not the others**

- **A** pays coupons as well as its redemption value, so it is more than one payment.
- **C** is a series of payments. The estimate is close for it and not exact.
- **D** is a series of payments without end.
