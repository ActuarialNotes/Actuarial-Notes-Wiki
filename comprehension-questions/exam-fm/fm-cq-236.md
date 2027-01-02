---
id: "fm-cq-236"
exam: "Financial Mathematics"
topic: "Cash Flow Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Cash+Flow+Matching
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2aff3b4a56a9b6a7d6e14ee27ec9cb155d098ddf8adb62cb6d2a0daeac24b3a4
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, cash flow matching, p.35 (work backwards, subtracting coupons from longer bonds), sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 54, PDF p.16, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-236.md
---

Liabilities due at times 1 and 2 are matched with a 1-year zero-coupon bond and a 2-year bond that pays annual coupons. How much must the 1-year bond pay at maturity?

- A) The time-1 liability plus the 2-year bond's coupon
- B) The time-1 liability, with no adjustment made
- C) The time-1 liability less the 2-year bond's coupon
- D) The time-1 liability discounted for a year at its yield

## Explanation

A coupon bond bought for a later liability also pays coupons on the earlier dates. The match is built backwards from the last liability, and each earlier liability is reduced by the coupons of every longer bond.

**Why not the others**

- **A** adds the coupon. The coupon is money already arriving at time 1, so it reduces what the shorter bond must pay.
- **B** leaves the coupon out. The assets would then pay more at time 1 than the liability.
- **D** is the bond's price. The amounts to buy are found from the cash flows, and yields are needed only for the cost.
