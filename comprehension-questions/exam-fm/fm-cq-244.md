---
id: "fm-cq-244"
exam: "Financial Mathematics"
topic: "Modified Duration"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Modified+Duration
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:69ae33c0db44dc7f270f34fcf2e4aee44a9e0d232900749c8de5ac1b1f849350
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), section 4, (4.1), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-244.md
---

A bond has a modified duration of 8. Its yield rises from 5% to 6%. About how much does its price change?

- A) It rises by about 8%
- B) It falls by about 1%
- C) It falls by about 6%
- D) It falls by about 8%

## Explanation

The present value falls by about $D_{\text{mod}}$ percent for each 1% rise in the rate. With $D_{\text{mod}} = 8$ and a rise of 1%, the price falls by about 8%.

**Why not the others**

- **A** has the size right and the direction wrong. A present value falls when the rate rises.
- **B** is the change in the yield itself, with the duration left out.
- **C** is the new yield. The fall depends on the change in the yield and on the duration.
