---
id: "fm-cq-234"
exam: "Financial Mathematics"
topic: "Convexity"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Convexity
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5d25a78d70b31dfba59b06d954b2a9529c63370be41fc55f508f7ab51f256c04
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 6, (6.1), PDF p.8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-234.md
---

Two sets of cash flows have the same present value and the same modified duration, and the first has the greater convexity. After a small change in the rate, how do their second-order estimated values compare?

- A) The first is higher only if the rate has fallen
- B) The first is higher only if the rate has risen
- C) The first is higher whichever way the rate moved
- D) The two are equal, because the durations are the same

## Explanation

The convexity term of the second-order estimate is $\frac{(i - i_0)^2}{2}\,\text{Conv}_{\text{mod}}$. The squared change is positive in either direction, so the greater convexity gives the higher estimate after a rise or a fall.

**Why not the others**

- **A** treats the convexity term as though its sign followed the direction of the change. The change is squared.
- **B** makes the same mistake in the other direction.
- **D** stops at the first-order estimate. Equal durations make the duration terms equal, and the convexity terms still differ.
